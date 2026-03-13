/**
 * 药材库管理页面
 * 提供药材的查看、搜索、添加、编辑和删除功能
 */
import React, { useState, useMemo } from 'react';
import {
  Card,
  Table,
  Input,
  Button,
  Space,
  Modal,
  Form,
  Select,
  InputNumber,
  Tag,
  Tooltip,
  message,
  Row,
  Col,
  Typography,
  Popconfirm,
  Checkbox,
  Divider,
} from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import { PROPERTIES } from '../utils/mockData';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const HerbsPage = ({ herbs, updateHerbs, prescriptions, updatePrescriptions }) => {
  // 状态管理
  const [searchText, setSearchText] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isHerbSelectorVisible, setIsHerbSelectorVisible] = useState(false);
  const [currentHerb, setCurrentHerb] = useState(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [herbSelectorSearch, setHerbSelectorSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  // 药方创建相关状态
  const [isPrescriptionModalVisible, setIsPrescriptionModalVisible] = useState(false);
  const [prescriptionForm] = Form.useForm();
  const [prescriptionHerbs, setPrescriptionHerbs] = useState([]);
  const [prescriptionLoading, setPrescriptionLoading] = useState(false);

  // 过滤后的药材数据
  const filteredHerbs = useMemo(() => {
    if (!searchText) return herbs;
    return herbs.filter(herb =>
      herb.name.toLowerCase().includes(searchText.toLowerCase()) ||
      herb.category1.toLowerCase().includes(searchText.toLowerCase()) ||
      herb.category2?.toLowerCase().includes(searchText.toLowerCase()) ||
      herb.efficacy.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [herbs, searchText]);

  // 分页数据
  const paginatedHerbs = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredHerbs.slice(startIndex, startIndex + pageSize);
  }, [filteredHerbs, currentPage, pageSize]);

  // 表格列定义
  const columns = [
    {
      title: '选择',
      dataIndex: 'id',
      key: 'selection',
      width: 60,
      render: (id) => (
        <Checkbox
          checked={selectedRowKeys.includes(id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedRowKeys([...selectedRowKeys, id]);
            } else {
              setSelectedRowKeys(selectedRowKeys.filter(key => key !== id));
            }
          }}
        />
      ),
    },
    {
      title: '序号',
      key: 'index',
      width: 60,
      render: (_, record, index) => index + 1,
    },
    {
      title: '药材名',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: '一级分类',
      dataIndex: 'category1',
      key: 'category1',
    },
    {
      title: '二级分类',
      dataIndex: 'category2',
      key: 'category2',
    },
    {
      title: '权重',
      dataIndex: 'weight',
      key: 'weight',
      render: (weight) => (
        <Tag color={weight >= 7 ? 'red' : weight >= 5 ? 'orange' : 'green'}>
          {weight}
        </Tag>
      ),
    },
    {
      title: '性味',
      dataIndex: 'nature',
      key: 'nature',
    },
    {
      title: '归经',
      dataIndex: 'meridian',
      key: 'meridian',
    },
    {
      title: '操作',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEditHerb(record)}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Popconfirm
              title="确认删除"
              description="确定要删除这个药材吗？此操作不可恢复。"
              onConfirm={() => handleDeleteHerb(record.id)}
              okText="删除"
              cancelText="取消"
            >
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value);
  };

  // 处理添加药材
  const handleAddHerb = () => {
    setCurrentHerb(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  // 处理编辑药材
  const handleEditHerb = (herb) => {
    setCurrentHerb(herb);
    form.setFieldsValue({
      ...herb,
      properties: PROPERTIES.map(prop => herb.properties[prop] || 0)
    });
    setIsModalVisible(true);
  };

  // 处理删除药材
  const handleDeleteHerb = (id) => {
    const updatedHerbs = herbs.filter(herb => herb.id !== id);
    updateHerbs(updatedHerbs);
    message.success('药材删除成功');
  };

  // 批量删除药材
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的药材');
      return;
    }

    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个药材吗？此操作不可恢复。`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        const updatedHerbs = herbs.filter(herb => !selectedRowKeys.includes(herb.id));
        updateHerbs(updatedHerbs);
        setSelectedRowKeys([]);
        message.success(`成功删除 ${selectedRowKeys.length} 个药材`);
      },
    });
  };

  // 从选中的药材创建药方
  const handleCreatePrescriptionFromSelectedHerbs = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要添加到药方的药材');
      return;
    }

    // 获取选中的药材数据
    const selectedHerbs = herbs.filter(herb => selectedRowKeys.includes(herb.id));

    // 将药材转换为药方药材格式
    const herbsForPrescription = selectedHerbs.map(herb => ({
      herbId: herb.id,
      name: herb.name,
      dosage: 10, // 默认剂量
      weight: herb.weight,
    }));

    // 设置药方药材列表
    setPrescriptionHerbs(herbsForPrescription);

    // 重置药方表单
    prescriptionForm.resetFields();

    // 关闭药材选择器，打开药方创建模态框
    setIsHerbSelectorVisible(false);
    setIsPrescriptionModalVisible(true);

    message.success(`已选择 ${selectedHerbs.length} 种药材，请填写药方信息`);
  };

  // 处理保存药方
  const handleSavePrescription = async () => {
    try {
      const values = await prescriptionForm.validateFields();
      setPrescriptionLoading(true);

      const prescriptionData = {
        ...values,
        id: prescriptions.length > 0 ? Math.max(...prescriptions.map(p => p.id)) + 1 : 1,
        herbs: prescriptionHerbs,
      };

      // 模拟API延迟
      setTimeout(() => {
        // 添加新药方
        updatePrescriptions([...prescriptions, prescriptionData]);
        message.success('药方添加成功');

        setPrescriptionLoading(false);
        setIsPrescriptionModalVisible(false);
        prescriptionForm.resetFields();
        setPrescriptionHerbs([]);
        setSelectedRowKeys([]); // 清空选中的药材
      }, 500);
    } catch (error) {
      console.error('药方表单验证失败:', error);
      setPrescriptionLoading(false);
    }
  };

  // 从药方中移除药材
  const removeHerbFromPrescription = (index) => {
    const newHerbs = [...prescriptionHerbs];
    newHerbs.splice(index, 1);
    setPrescriptionHerbs(newHerbs);
  };

  // 更新药材剂量
  const updateHerbDosage = (index, dosage) => {
    const newHerbs = [...prescriptionHerbs];
    newHerbs[index].dosage = dosage;
    setPrescriptionHerbs(newHerbs);
  };

  // 处理保存药材
  const handleSaveHerb = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 构建药性对象
      const properties = {};
      PROPERTIES.forEach((prop, index) => {
        properties[prop] = values.properties[index] || 0;
      });

      const herbData = {
        ...values,
        properties,
        id: currentHerb ? currentHerb.id : herbs.length > 0 ? Math.max(...herbs.map(h => h.id)) + 1 : 1,
      };

      // 模拟API延迟
      setTimeout(() => {
        if (currentHerb) {
          // 更新现有药材
          const updatedHerbs = herbs.map(herb =>
            herb.id === currentHerb.id ? herbData : herb
          );
          updateHerbs(updatedHerbs);
          message.success('药材更新成功');
        } else {
          // 添加新药材
          updateHerbs([...herbs, herbData]);
          message.success('药材添加成功');
        }

        setLoading(false);
        setIsModalVisible(false);
        form.resetFields();
      }, 500);
    } catch (error) {
      console.error('表单验证失败:', error);
      setLoading(false);
    }
  };

  // 全选/全不选
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRowKeys(filteredHerbs.map(herb => herb.id));
    } else {
      setSelectedRowKeys([]);
    }
  };

  // 渲染药性权重输入
  const renderPropertyInputs = () => (
    <Row gutter={[8, 8]}>
      {PROPERTIES.map((property, index) => (
        <Col key={property} span={8}>
          <Form.Item
            name={['properties', index]}
            label={property}
            initialValue={0}
            rules={[{ required: true, message: '请输入权重' }]}
          >
            <InputNumber
              min={0}
              max={10}
              style={{ width: '100%' }}
              placeholder="0-10"
            />
          </Form.Item>
        </Col>
      ))}
    </Row>
  );

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>药材库管理</Title>

      {/* 搜索和操作栏 */}
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col flex="auto">
            <Input
              placeholder="搜索药材名、分类或功效..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentPage(1);
              }}
              style={{ maxWidth: '400px' }}
            />
          </Col>
          <Col>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddHerb}
              >
                添加药材
              </Button>
              <Button
                icon={<FileTextOutlined />}
                disabled={selectedRowKeys.length === 0}
                onClick={() => setIsHerbSelectorVisible(true)}
              >
                添加为药方 ({selectedRowKeys.length})
              </Button>
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleBatchDelete}
                disabled={selectedRowKeys.length === 0}
              >
                批量删除
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 药材表格 */}
      <Card>
        <div style={{ marginBottom: '16px' }}>
          <Checkbox
            checked={selectedRowKeys.length === filteredHerbs.length && filteredHerbs.length > 0}
            indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < filteredHerbs.length}
            onChange={handleSelectAll}
            disabled={filteredHerbs.length === 0}
          >
            全选 ({selectedRowKeys.length}/{filteredHerbs.length})
          </Checkbox>
        </div>
        <Table
          columns={columns}
          dataSource={paginatedHerbs}
          rowKey="id"
          pagination={{
            pageSize: pageSize,
            current: currentPage,
            total: filteredHerbs.length,
            pageSizeOptions: ['10', '20', '50', '100'],
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
            onShowSizeChange: (current, size) => {
              setCurrentPage(1);
              setPageSize(size);
            },
          }}
          scroll={{ x: true }}
        />
      </Card>

      {/* 添加/编辑药材模态框 */}
      <Modal
        title={currentHerb ? '编辑药材' : '添加新药材'}
        open={isModalVisible}
        onOk={handleSaveHerb}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        width={800}
        confirmLoading={loading}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            weight: 1,
            properties: PROPERTIES.map(() => 0)
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="药材名"
                rules={[{ required: true, message: '请输入药材名' }]}
              >
                <Input placeholder="如：人参" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="category1"
                label="一级分类"
                rules={[{ required: true, message: '请选择一级分类' }]}
              >
                <Select placeholder="选择一级分类">
                  <Option value="补虚药">补虚药</Option>
                  <Option value="清热药">清热药</Option>
                  <Option value="利水渗湿药">利水渗湿药</Option>
                  <Option value="解表药">解表药</Option>
                  <Option value="温里药">温里药</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="category2"
                label="二级分类"
              >
                <Input placeholder="如：补气药" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="weight"
                label="权重 (1-10)"
                rules={[{ required: true, message: '请输入权重' }]}
              >
                <InputNumber min={1} max={10} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="nature"
                label="性味"
              >
                <Input placeholder="如：甘、微苦，微温" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="meridian"
                label="归经"
              >
                <Input placeholder="如：脾、肺、心经" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="efficacy"
                label="功效"
              >
                <TextArea placeholder="请输入功效" rows={2} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="clinical"
                label="临床应用"
              >
                <TextArea placeholder="请输入临床应用" rows={2} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Title level={5}>药性权重 (0-10)</Title>
              {renderPropertyInputs()}
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* 药材选择器模态框（用于添加到药方） */}
      <Modal
        title="选择药材添加到药方"
        open={isHerbSelectorVisible}
        onCancel={() => setIsHerbSelectorVisible(false)}
        width={800}
        footer={null}
      >
        <p style={{ marginBottom: '16px' }}>
          已选择 {selectedRowKeys.length} 个药材，点击下方按钮添加到新药方。
        </p>
        <div style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            onClick={() => handleCreatePrescriptionFromSelectedHerbs()}
          >
            创建新药方
          </Button>
        </div>
      </Modal>

      {/* 药方创建模态框 */}
      <Modal
        title="创建新药方"
        open={isPrescriptionModalVisible}
        onOk={handleSavePrescription}
        onCancel={() => {
          setIsPrescriptionModalVisible(false);
          prescriptionForm.resetFields();
          setPrescriptionHerbs([]);
        }}
        width={800}
        confirmLoading={prescriptionLoading}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={prescriptionForm}
          layout="vertical"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="药方名称"
                rules={[{ required: true, message: '请输入药方名称' }]}
              >
                <Input placeholder="如：四君子汤" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="efficacy"
                label="功效"
                rules={[{ required: true, message: '请输入功效' }]}
              >
                <Input placeholder="如：益气健脾" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="description"
                label="描述"
              >
                <TextArea placeholder="请输入药方描述" rows={3} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="indications"
                label="主治"
              >
                <TextArea placeholder="请输入主治症状" rows={3} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="usage"
                label="用法"
              >
                <TextArea placeholder="请输入用法用量" rows={3} />
              </Form.Item>
            </Col>
          </Row>
        </Form>

        {/* 药材组成部分 */}
        <Divider>药材组成</Divider>
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <Text strong>已添加药材 ({prescriptionHerbs.length} 种)</Text>
          </div>
          {prescriptionHerbs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#fafafa', borderRadius: '4px' }}>
              <Text type="secondary">尚未添加药材</Text>
            </div>
          ) : (
            <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '4px', padding: '10px' }}>
              {prescriptionHerbs.map((herb, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px',
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  <div>
                    <Text strong>{herb.name}</Text>
                    <Text type="secondary" style={{ marginLeft: '8px' }}>权重: {herb.weight}</Text>
                  </div>
                  <Space>
                    <InputNumber
                      value={herb.dosage}
                      onChange={(value) => updateHerbDosage(index, value)}
                      min={1}
                      max={100}
                      addonAfter="g"
                      style={{ width: '120px' }}
                    />
                    <Button
                      type="text"
                      danger
                      icon={<CloseOutlined />}
                      onClick={() => removeHerbFromPrescription(index)}
                    />
                  </Space>
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default HerbsPage;
/**
 * 药方库管理页面
 * 提供药方的查看、搜索、添加、编辑和删除功能
 */
import React, { useState, useMemo } from 'react';
import {
  Card,
  Input,
  Button,
  Space,
  Modal,
  Form,
  InputNumber,
  Tag,
  Tooltip,
  message,
  Row,
  Col,
  Typography,
  Popconfirm,
  Checkbox,
  Select,
  Divider,
} from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  MedicineBoxOutlined,
  BarChartOutlined,
  CloseOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const PrescriptionsPage = ({ prescriptions, updatePrescriptions, herbs }) => {
  // 状态管理
  const [searchText, setSearchText] = useState('');
  const [selectedPrescriptionIds, setSelectedPrescriptionIds] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isHerbSelectorVisible, setIsHerbSelectorVisible] = useState(false);
  const [currentPrescription, setCurrentPrescription] = useState(null);
  const [prescriptionHerbs, setPrescriptionHerbs] = useState([]);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [herbSelectorSearch, setHerbSelectorSearch] = useState('');
  const [selectedHerbIds, setSelectedHerbIds] = useState([]);

  // 过滤后的药方数据
  const filteredPrescriptions = useMemo(() => {
    if (!searchText) return prescriptions;
    return prescriptions.filter(prescription =>
      prescription.name.toLowerCase().includes(searchText.toLowerCase()) ||
      prescription.description.toLowerCase().includes(searchText.toLowerCase()) ||
      prescription.efficacy.toLowerCase().includes(searchText.toLowerCase()) ||
      prescription.herbs.some(herb => herb.name.toLowerCase().includes(searchText.toLowerCase()))
    );
  }, [prescriptions, searchText]);

  // 分页数据
  const paginatedPrescriptions = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredPrescriptions.slice(startIndex, startIndex + pageSize);
  }, [filteredPrescriptions, currentPage, pageSize]);

  // 药材选择器中过滤后的药材数据
  const filteredHerbsForSelector = useMemo(() => {
    if (!herbs) return [];
    const filtered = herbs.filter(herb =>
      herb.name.toLowerCase().includes(herbSelectorSearch.toLowerCase()) ||
      herb.category1.toLowerCase().includes(herbSelectorSearch.toLowerCase()) ||
      herb.category2?.toLowerCase().includes(herbSelectorSearch.toLowerCase()) ||
      herb.efficacy.toLowerCase().includes(herbSelectorSearch.toLowerCase())
    );
    return filtered;
  }, [herbs, herbSelectorSearch]);

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value);
    setCurrentPage(1); // 搜索时重置到第一页
  };

  // 处理添加药方
  const handleAddPrescription = () => {
    setCurrentPrescription(null);
    setPrescriptionHerbs([]);
    form.resetFields();
    setIsModalVisible(true);
  };

  // 处理编辑药方
  const handleEditPrescription = (prescription) => {
    setCurrentPrescription(prescription);
    setPrescriptionHerbs(prescription.herbs || []);
    form.setFieldsValue({
      name: prescription.name,
      description: prescription.description,
      efficacy: prescription.efficacy,
      indications: prescription.indications,
      usage: prescription.usage,
    });
    setIsModalVisible(true);
  };

  // 处理删除药方
  const handleDeletePrescription = (id) => {
    const updatedPrescriptions = prescriptions.filter(p => p.id !== id);
    updatePrescriptions(updatedPrescriptions);
    message.success('药方删除成功');
  };

  // 批量删除药方
  const handleBatchDelete = () => {
    if (selectedPrescriptionIds.length === 0) {
      message.warning('请先选择要删除的药方');
      return;
    }

    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedPrescriptionIds.length} 个药方吗？此操作不可恢复。`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        const updatedPrescriptions = prescriptions.filter(
          p => !selectedPrescriptionIds.includes(p.id)
        );
        updatePrescriptions(updatedPrescriptions);
        setSelectedPrescriptionIds([]);
        message.success(`成功删除 ${selectedPrescriptionIds.length} 个药方`);
      },
    });
  };

  // 处理保存药方
  const handleSavePrescription = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const prescriptionData = {
        ...values,
        id: currentPrescription ? currentPrescription.id : prescriptions.length > 0 ? Math.max(...prescriptions.map(p => p.id)) + 1 : 1,
        herbs: prescriptionHerbs,
      };

      // 模拟API延迟
      setTimeout(() => {
        if (currentPrescription) {
          // 更新现有药方
          const updatedPrescriptions = prescriptions.map(p =>
            p.id === currentPrescription.id ? prescriptionData : p
          );
          updatePrescriptions(updatedPrescriptions);
          message.success('药方更新成功');
        } else {
          // 添加新药方
          updatePrescriptions([...prescriptions, prescriptionData]);
          message.success('药方添加成功');
        }

        setLoading(false);
        setIsModalVisible(false);
        form.resetFields();
        setPrescriptionHerbs([]);
      }, 500);
    } catch (error) {
      console.error('表单验证失败:', error);
      setLoading(false);
    }
  };

  // 打开药材选择器
  const showHerbSelector = () => {
    setIsHerbSelectorVisible(true);
  };

  // 添加药材到药方
  const addHerbsToPrescription = (selectedHerbIds) => {
    const herbsToAdd = herbs
      .filter(herb => selectedHerbIds.includes(herb.id))
      .map(herb => ({
        herbId: herb.id,
        name: herb.name,
        dosage: 10, // 默认剂量
        weight: herb.weight,
      }));

    setPrescriptionHerbs([...prescriptionHerbs, ...herbsToAdd]);
    setIsHerbSelectorVisible(false);
    message.success(`添加了 ${herbsToAdd.length} 种药材`);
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

  // 渲染药方卡片
  const renderPrescriptionCard = (prescription) => {
    const isSelected = selectedPrescriptionIds.includes(prescription.id);

    return (
      <Card
        key={prescription.id}
        className="prescription-card"
        style={{
          marginBottom: '16px',
          border: isSelected ? '2px solid #4a6ee0' : '1px solid #eaeaea',
          position: 'relative',
          cursor: 'pointer',
        }}
        bodyStyle={{ padding: '20px' }}
        onClick={() => {
          if (isSelected) {
            setSelectedPrescriptionIds(selectedPrescriptionIds.filter(id => id !== prescription.id));
          } else {
            setSelectedPrescriptionIds([...selectedPrescriptionIds, prescription.id]);
          }
        }}
      >

        {/* 药方标题和操作按钮 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
          <div>
            <Title level={4} style={{ margin: 0 }}>{prescription.name}</Title>
            <Text type="secondary" style={{ fontSize: '14px' }}>{prescription.description}</Text>
          </div>
          <Space>
            <Tooltip title="编辑">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditPrescription(prescription);
                }}
              />
            </Tooltip>
            <Tooltip title="删除">
              <Popconfirm
                title="确认删除"
                description="确定要删除这个药方吗？此操作不可恢复。"
                onConfirm={(e) => {
                  if (e) e.stopPropagation();
                  handleDeletePrescription(prescription.id);
                }}
                okText="删除"
                cancelText="取消"
              >
                <Button
                  type="text"
                  danger
                  icon={<CloseOutlined />}
                  onClick={(e) => e.stopPropagation()}
                />
              </Popconfirm>
            </Tooltip>
          </Space>
        </div>

        {/* 药方基本信息 */}
        <Row gutter={[16, 16]} style={{ marginBottom: '15px' }}>
          <Col span={8}>
            <div>
              <Text strong>功效：</Text>
              <Tag color="blue" style={{ marginLeft: '8px' }}>{prescription.efficacy}</Tag>
            </div>
          </Col>
          <Col span={16}>
            <div>
              <Text strong>主治：</Text>
              <Text style={{ marginLeft: '8px' }}>{prescription.indications}</Text>
            </div>
          </Col>
        </Row>

        {/* 用法用量 */}
        <div style={{ marginBottom: '15px' }}>
          <Text strong>用法：</Text>
          <Text style={{ marginLeft: '8px' }}>{prescription.usage}</Text>
        </div>

        {/* 药材组成 */}
        <div>
          <Text strong>药材组成：</Text>
          <div style={{ marginTop: '10px' }}>
            <Space wrap>
              {prescription.herbs.map((herb, index) => (
                <Tag key={index} className="herb-tag">
                  {herb.name} {herb.dosage}g
                </Tag>
              ))}
            </Space>
          </div>
        </div>
      </Card>
    );
  };

  // 渲染分页控件
  const renderPagination = () => {
    const totalPages = Math.ceil(filteredPrescriptions.length / pageSize);
    
    return (
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fafafa', borderRadius: '8px' }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space>
              <span>每页显示：</span>
              <Select
                value={pageSize}
                onChange={(value) => {
                  setPageSize(value);
                  setCurrentPage(1);
                }}
                style={{ width: '100px' }}
              >
                <Option value={10}>10</Option>
                <Option value={20}>20</Option>
                <Option value={50}>50</Option>
                <Option value={100}>100</Option>
              </Select>
              <span>条，共 {filteredPrescriptions.length} 条记录</span>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
              >
                首页
              </Button>
              <Button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                上一页
              </Button>
              <span>
                第 {currentPage} 页 / 共 {totalPages} 页
              </span>
              <Button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                下一页
              </Button>
              <Button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
              >
                末页
              </Button>
            </Space>
          </Col>
          <Col>
            <Space>
              <span>跳至第</span>
              <InputNumber
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(value) => setCurrentPage(value)}
                style={{ width: '80px' }}
              />
              <span>页</span>
              <Button onClick={() => {
                if (currentPage >= 1 && currentPage <= totalPages) {
                  setCurrentPage(currentPage);
                }
              }}>
                跳转
              </Button>
            </Space>
          </Col>
        </Row>
      </div>
    );
  };

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>药方库管理</Title>

      {/* 搜索和操作栏 */}
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col flex="auto">
            <Input
              placeholder="搜索药方名、描述或药材..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ maxWidth: '400px' }}
            />
          </Col>
          <Col>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddPrescription}
              >
                添加药方
              </Button>
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleBatchDelete}
                disabled={selectedPrescriptionIds.length === 0}
              >
                批量删除 ({selectedPrescriptionIds.length})
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 药方列表 */}
      <Card>
        {/* 选择控制 */}
        {filteredPrescriptions.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <Checkbox
              checked={selectedPrescriptionIds.length === filteredPrescriptions.length}
              indeterminate={selectedPrescriptionIds.length > 0 && selectedPrescriptionIds.length < filteredPrescriptions.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedPrescriptionIds(filteredPrescriptions.map(p => p.id));
                } else {
                  setSelectedPrescriptionIds([]);
                }
              }}
            >
              全选 ({selectedPrescriptionIds.length}/{filteredPrescriptions.length})
            </Checkbox>
          </div>
        )}

        {/* 药方卡片列表 */}
        {paginatedPrescriptions.map(renderPrescriptionCard)}

        {/* 分页控件 */}
        {filteredPrescriptions.length > 0 && renderPagination()}

        {/* 无数据提示 */}
        {filteredPrescriptions.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <MedicineBoxOutlined style={{ fontSize: '48px', color: '#ccc', marginBottom: '16px' }} />
            <Title level={4} style={{ color: '#999' }}>暂无药方数据</Title>
            <Text type="secondary">点击"添加药方"按钮创建第一个药方</Text>
          </div>
        )}
      </Card>

      {/* 添加/编辑药方模态框 */}
      <Modal
        title={currentPrescription ? '编辑药方' : '添加新药方'}
        open={isModalVisible}
        onOk={handleSavePrescription}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setPrescriptionHerbs([]);
        }}
        width={800}
        confirmLoading={loading}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={form}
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
            <Button type="primary" onClick={showHerbSelector}>
              添加药材
            </Button>
          </div>
          {prescriptionHerbs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#fafafa', borderRadius: '4px' }}>
              <Text type="secondary">尚未添加药材，点击上方"添加药材"按钮选择药材</Text>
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

      {/* 药材选择器模态框 */}
      <Modal
        title="选择药材"
        open={isHerbSelectorVisible}
        onCancel={() => {
          setIsHerbSelectorVisible(false);
          setHerbSelectorSearch('');
          setSelectedHerbIds([]);
        }}
        width={800}
        footer={[
          <Button key="cancel" onClick={() => {
            setIsHerbSelectorVisible(false);
            setHerbSelectorSearch('');
            setSelectedHerbIds([]);
          }}>
            取消
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={() => {
              addHerbsToPrescription(selectedHerbIds);
              setHerbSelectorSearch('');
              setSelectedHerbIds([]);
            }}
            disabled={selectedHerbIds.length === 0}
          >
            添加选中的药材 ({selectedHerbIds.length})
          </Button>,
        ]}
      >
        <p style={{ marginBottom: '16px' }}>
          从药材库中选择药材添加到当前药方。可以搜索药材名称、分类或功效。
        </p>

        {/* 搜索框 */}
        <div style={{ marginBottom: '16px' }}>
          <Input
            placeholder="搜索药材名、分类或功效..."
            prefix={<SearchOutlined />}
            value={herbSelectorSearch}
            onChange={(e) => setHerbSelectorSearch(e.target.value)}
            allowClear
          />
        </div>

        {/* 全选控制 */}
        {filteredHerbsForSelector.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <Checkbox
              checked={selectedHerbIds.length === filteredHerbsForSelector.length}
              indeterminate={selectedHerbIds.length > 0 && selectedHerbIds.length < filteredHerbsForSelector.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedHerbIds(filteredHerbsForSelector.map(herb => herb.id));
                } else {
                  setSelectedHerbIds([]);
                }
              }}
            >
              全选 ({selectedHerbIds.length}/{filteredHerbsForSelector.length})
            </Checkbox>
          </div>
        )}

        {/* 药材列表 */}
        <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #f0f0f0', borderRadius: '4px', padding: '8px' }}>
          {filteredHerbsForSelector.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Text type="secondary">未找到匹配的药材</Text>
            </div>
          ) : (
            <Row gutter={[8, 8]}>
              {filteredHerbsForSelector.map(herb => {
                const isSelected = selectedHerbIds.includes(herb.id);
                return (
                  <Col key={herb.id} span={24}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        border: `1px solid ${isSelected ? '#4a6ee0' : '#eaeaea'}`,
                        borderRadius: '4px',
                        backgroundColor: isSelected ? '#f0f5ff' : '#fff',
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedHerbIds(selectedHerbIds.filter(id => id !== herb.id));
                        } else {
                          setSelectedHerbIds([...selectedHerbIds, herb.id]);
                        }
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Checkbox checked={isSelected} />
                          <Text strong>{herb.name}</Text>
                          <Tag color={herb.weight >= 7 ? 'red' : herb.weight >= 5 ? 'orange' : 'green'}>
                            权重: {herb.weight}
                          </Tag>
                          <Tag color="blue">{herb.category1}</Tag>
                          {herb.category2 && <Tag color="cyan">{herb.category2}</Tag>}
                        </div>
                        <Text type="secondary" style={{ marginTop: '4px', display: 'block' }}>
                          性味: {herb.nature} | 归经: {herb.meridian}
                        </Text>
                        <Text style={{ fontSize: '12px', marginTop: '2px', display: 'block' }}>
                          功效: {herb.efficacy}
                        </Text>
                      </div>
                      <div>
                        <MedicineBoxOutlined style={{ color: '#4a6ee0' }} />
                      </div>
                    </div>
                  </Col>
                );
              })}
            </Row>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default PrescriptionsPage;
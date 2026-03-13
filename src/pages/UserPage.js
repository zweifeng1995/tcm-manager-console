/**
 * 用户信息页面
 * 显示用户信息和账户设置
 */
import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Typography,
  Avatar,
  Button,
  Form,
  Input,
  message,
  Space,
  Divider,
  Tag,
  Descriptions,
  Upload,
  Modal,
} from 'antd';
import {
  UserOutlined,
  EditOutlined,
  SaveOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  UploadOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const UserPage = ({ userInfo, onUpdateUserInfo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [form] = Form.useForm();

  // 模拟用户数据
  const [userData, setUserData] = useState({
    name: userInfo?.name || '管理员',
    avatar: userInfo?.avatar || '管',
    email: 'admin@tcm-manager.com',
    phone: '+86 138 0013 8000',
    department: '中医管理部',
    role: '系统管理员',
    joinDate: '2023-01-15',
    lastLogin: '2026-02-19 14:30:00',
    description: '负责中医管理系统的日常维护和数据分析工作，擅长中医经典方剂的管理与优化。',
  });

  // 处理保存用户信息
  const handleSaveUserInfo = async () => {
    try {
      const values = await form.validateFields();
      const updatedData = {
        ...userData,
        ...values,
        avatar: avatarFile ? URL.createObjectURL(avatarFile) : userData.avatar,
      };
      
      setUserData(updatedData);
      
      if (onUpdateUserInfo) {
        onUpdateUserInfo(updatedData);
      }
      
      setIsEditing(false);
      message.success('用户信息更新成功');
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 处理头像上传
  const handleAvatarUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('只能上传图片文件');
      return false;
    }

    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('图片大小不能超过2MB');
      return false;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    return false; // 阻止自动上传
  };

  // 预览头像
  const handleAvatarPreview = () => {
    Modal.info({
      title: '头像预览',
      content: (
        <div style={{ textAlign: 'center' }}>
          <img
            alt="头像预览"
            src={avatarPreview || `https://ui-avatars.com/api/?name=${userData.name}&background=4a6ee0&color=fff`}
            style={{ maxWidth: '100%' }}
          />
        </div>
      ),
      onOk() {},
    });
  };

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>用户信息</Title>

      {/* 用户信息卡片 */}
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={[32, 32]}>
          {/* 左侧：头像和基本信息 */}
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Avatar
                  size={120}
                  src={avatarPreview || `https://ui-avatars.com/api/?name=${userData.name}&background=4a6ee0&color=fff`}
                  style={{ marginBottom: '16px' }}
                >
                  {!avatarPreview && userData.avatar}
                </Avatar>
                {isEditing && (
                  <div style={{ position: 'absolute', bottom: '16px', right: '0' }}>
                    <Upload
                      accept="image/*"
                      beforeUpload={handleAvatarUpload}
                      showUploadList={false}
                    >
                      <Button
                        type="primary"
                        shape="circle"
                        icon={<UploadOutlined />}
                        size="small"
                      />
                    </Upload>
                  </div>
                )}
              </div>
              
              <Title level={3}>{userData.name}</Title>
              <Tag color="blue" style={{ fontSize: '14px', padding: '4px 12px' }}>
                {userData.role}
              </Tag>
              
              {!isEditing && (
                <div style={{ marginTop: '16px' }}>
                  <Button
                    type="primary"
                    icon={<EditOutlined />}
                    onClick={() => {
                      setIsEditing(true);
                      form.setFieldsValue(userData);
                    }}
                  >
                    编辑信息
                  </Button>
                </div>
              )}
            </div>
          </Col>

          {/* 右侧：详细信息 */}
          <Col xs={24} md={16}>
            {isEditing ? (
              <Form
                form={form}
                layout="vertical"
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name="name"
                      label="姓名"
                      rules={[{ required: true, message: '请输入姓名' }]}
                    >
                      <Input prefix={<UserOutlined />} placeholder="请输入姓名" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="email"
                      label="邮箱"
                      rules={[
                        { required: true, message: '请输入邮箱' },
                        { type: 'email', message: '请输入有效的邮箱地址' },
                      ]}
                    >
                      <Input prefix={<MailOutlined />} placeholder="请输入邮箱" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="phone"
                      label="手机号"
                      rules={[{ required: true, message: '请输入手机号' }]}
                    >
                      <Input prefix={<PhoneOutlined />} placeholder="请输入手机号" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="department"
                      label="部门"
                      rules={[{ required: true, message: '请输入部门' }]}
                    >
                      <Input prefix={<UserOutlined />} placeholder="请输入部门" />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      name="description"
                      label="个人简介"
                    >
                      <TextArea
                        rows={4}
                        placeholder="请输入个人简介"
                        maxLength={500}
                        showCount
                      />
                    </Form.Item>
                  </Col>
                </Row>
                
                <div style={{ textAlign: 'right' }}>
                  <Space>
                    <Button onClick={() => setIsEditing(false)}>
                      取消
                    </Button>
                    <Button
                      type="primary"
                      icon={<SaveOutlined />}
                      onClick={handleSaveUserInfo}
                    >
                      保存信息
                    </Button>
                  </Space>
                </div>
              </Form>
            ) : (
              <Descriptions
                title="基本信息"
                bordered
                column={{ xs: 1, sm: 2 }}
                style={{ marginBottom: '24px' }}
              >
                <Descriptions.Item label="姓名">{userData.name}</Descriptions.Item>
                <Descriptions.Item label="邮箱">{userData.email}</Descriptions.Item>
                <Descriptions.Item label="手机号">{userData.phone}</Descriptions.Item>
                <Descriptions.Item label="部门">{userData.department}</Descriptions.Item>
                <Descriptions.Item label="角色">{userData.role}</Descriptions.Item>
                <Descriptions.Item label="加入日期">
                  <Space>
                    <CalendarOutlined />
                    {userData.joinDate}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="最后登录" span={2}>
                  {userData.lastLogin}
                </Descriptions.Item>
              </Descriptions>
            )}

            {/* 个人简介 */}
            <Card type="inner" title="个人简介" style={{ marginTop: '16px' }}>
              <Paragraph>{userData.description}</Paragraph>
            </Card>
          </Col>
        </Row>
      </Card>

      {/* 账户安全 */}
      <Card title="账户安全" style={{ marginBottom: '24px' }}>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Card type="inner" title="修改密码" size="small">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text type="secondary">定期修改密码以确保账户安全</Text>
                <Button
                  type="primary"
                  icon={<LockOutlined />}
                  onClick={() => message.info('密码修改功能开发中')}
                >
                  修改密码
                </Button>
              </Space>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card type="inner" title="登录设备管理" size="small">
              <Space direction="vertical">
                <Text type="secondary">管理已登录的设备</Text>
                <Button onClick={() => message.info('设备管理功能开发中')}>
                  查看设备
                </Button>
              </Space>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card type="inner" title="隐私设置" size="small">
              <Space direction="vertical">
                <Text type="secondary">管理个人信息可见性</Text>
                <Button onClick={() => message.info('隐私设置功能开发中')}>
                  隐私设置
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>
      </Card>

      {/* 系统权限 */}
      <Card title="系统权限">
        <Row gutter={[8, 8]}>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>药方管理</Title>
              <Tag color="green">完全访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                可创建、编辑、删除所有药方
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>药材管理</Title>
              <Tag color="green">完全访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                可管理药材库中的所有药材
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>用户管理</Title>
              <Tag color="orange">部分访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                可查看用户信息，不可修改权限
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>系统设置</Title>
              <Tag color="green">完全访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                可配置系统参数和外观
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>数据导出</Title>
              <Tag color="green">完全访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                可导出所有数据为Excel/PDF
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card size="small">
              <Title level={5}>API访问</Title>
              <Tag color="red">受限访问</Tag>
              <Text type="secondary" style={{ display: 'block', marginTop: '8px' }}>
                仅限读取API，不可修改
              </Text>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default UserPage;
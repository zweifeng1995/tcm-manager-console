/**
 * 系统设置页面
 * 提供用户设置和系统配置功能
 */
import React, { useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Select,
  Switch,
  Typography,
  Divider,
  Space,
  Modal,
  message,
  Avatar,
} from 'antd';
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  SettingOutlined,
  DatabaseOutlined,
  BellOutlined,
  LogoutOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const SettingsPage = ({ onLogout }) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // 处理账户设置保存
  const handleAccountSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      // 模拟API请求
      setTimeout(() => {
        message.success('账户设置已保存');
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 处理数据备份
  const handleBackup = () => {
    setLoading(true);
    setTimeout(() => {
      message.success('数据备份成功！');
      setLoading(false);
    }, 1000);
  };

  // 处理缓存清除
  const handleClearCache = () => {
    Modal.confirm({
      title: '确认清除缓存',
      content: '确定要清除系统缓存吗？这不会影响您的个人数据。',
      okText: '清除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        message.success('缓存已清除');
      },
    });
  };

  // 处理退出登录
  const handleLogout = () => {
    Modal.confirm({
      title: '确认退出登录',
      content: '确定要退出登录吗？',
      okText: '退出',
      okType: 'danger',
      cancelText: '取消',
      onOk: onLogout,
    });
  };

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>系统设置</Title>

      {/* 账户设置 */}
      <Card style={{ marginBottom: '24px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Title level={4} style={{ color: '#1a73e8', marginBottom: '16px' }}>
            <UserOutlined style={{ marginRight: '8px' }} />
            账户设置
          </Title>

          <Form
            form={form}
            layout="vertical"
            initialValues={{
              username: '管理员',
              email: 'admin@tcm.com',
              theme: 'light',
              language: 'zh',
              notifications: true,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {/* 用户名 */}
              <Form.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="请输入用户名"
                />
              </Form.Item>

              {/* 邮箱 */}
              <Form.Item
                name="email"
                label="邮箱"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入有效的邮箱地址' },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="请输入邮箱"
                />
              </Form.Item>

              {/* 密码 */}
              <Form.Item
                label="密码"
                help="上次修改：2026-01-15"
              >
                <Button
                  onClick={() => message.info('修改密码功能开发中')}
                >
                  修改密码
                </Button>
              </Form.Item>

              {/* 主题 */}
              <Form.Item
                name="theme"
                label="主题"
              >
                <Select>
                  <Option value="light">浅色主题</Option>
                  <Option value="dark">深色主题</Option>
                  <Option value="auto">跟随系统</Option>
                </Select>
              </Form.Item>

              {/* 语言 */}
              <Form.Item
                name="language"
                label="语言"
              >
                <Select>
                  <Option value="zh">简体中文</Option>
                  <Option value="en">English</Option>
                </Select>
              </Form.Item>

              {/* 消息通知 */}
              <Form.Item
                name="notifications"
                label="消息通知"
                valuePropName="checked"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
            </div>

            <div style={{ textAlign: 'right', marginTop: '16px' }}>
              <Button
                type="primary"
                onClick={handleAccountSave}
                loading={loading}
              >
                保存设置
              </Button>
            </div>
          </Form>
        </Space>
      </Card>

      {/* 数据管理 */}
      <Card style={{ marginBottom: '24px' }}>
        <Title level={4} style={{ color: '#1a73e8', marginBottom: '16px' }}>
          <DatabaseOutlined style={{ marginRight: '8px' }} />
          数据管理
        </Title>

        <Space direction="vertical" style={{ width: '100%' }}>
          {/* 数据备份 */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            marginBottom: '8px',
          }}>
            <div>
              <Text strong style={{ display: 'block', marginBottom: '4px' }}>数据备份</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>上次备份：2026-02-17</Text>
            </div>
            <Button
              type="primary"
              onClick={handleBackup}
              loading={loading}
            >
              立即备份
            </Button>
          </div>

          {/* 数据恢复 */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            marginBottom: '8px',
          }}>
            <div>
              <Text strong style={{ display: 'block', marginBottom: '4px' }}>数据恢复</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>从备份文件恢复数据</Text>
            </div>
            <Button
              onClick={() => message.info('数据恢复功能开发中')}
            >
              恢复
            </Button>
          </div>

          {/* 清除缓存 */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
          }}>
            <div>
              <Text strong style={{ display: 'block', marginBottom: '4px' }}>清除缓存</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>清除系统缓存数据</Text>
            </div>
            <Button
              onClick={handleClearCache}
            >
              清除
            </Button>
          </div>
        </Space>
      </Card>

      {/* 系统信息 */}
      <Card style={{ marginBottom: '24px' }}>
        <Title level={4} style={{ color: '#1a73e8', marginBottom: '16px' }}>
          <SettingOutlined style={{ marginRight: '8px' }} />
          系统信息
        </Title>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <Text strong style={{ display: 'block', marginBottom: '4px' }}>系统版本</Text>
            <Text type="secondary">v2.1.0</Text>
          </div>
          <div>
            <Text strong style={{ display: 'block', marginBottom: '4px' }}>最后更新</Text>
            <Text type="secondary">2026-02-18</Text>
          </div>
          <div>
            <Text strong style={{ display: 'block', marginBottom: '4px' }}>开发者</Text>
            <Text type="secondary">中医管理系统团队</Text>
          </div>
          <div>
            <Text strong style={{ display: 'block', marginBottom: '4px' }}>技术支持</Text>
            <Text type="secondary">support@tcm.com</Text>
          </div>
        </div>
      </Card>

      {/* 退出登录 */}
      <Card>
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <Avatar
            size={64}
            icon={<UserOutlined />}
            style={{
              backgroundColor: '#4a6ee0',
              marginBottom: '16px',
            }}
          />
          <Title level={4} style={{ marginBottom: '8px' }}>管理员</Title>
          <Text type="secondary" style={{ display: 'block', marginBottom: '24px' }}>
            您已登录为系统管理员
          </Text>
          <Button
            danger
            type="primary"
            size="large"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{ width: '200px' }}
          >
            退出登录
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPage;
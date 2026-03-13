/**
 * 登录页面组件
 * 提供用户登录功能
 */
import React, { useState } from 'react';
import { Card, Form, Input, Button, Checkbox, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { MedicineBoxOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const LoginPage = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  // 处理表单提交
  const onFinish = (values) => {
    setLoading(true);
    // 模拟API请求延迟
    setTimeout(() => {
      const { username, password, remember } = values;
      onLogin(username, password, remember);
      setLoading(false);
    }, 500);
  };

  // 处理忘记密码点击
  const handleForgotPassword = () => {
    message.info('找回密码功能开发中');
  };

  // 处理注册点击
  const handleRegister = () => {
    message.info('注册功能开发中');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px',
    }}>
      <Card
        style={{
          width: '100%',
          maxWidth: '400px',
          borderRadius: '12px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
          border: 'none',
        }}
        bordered={false}
      >
        {/* Logo和标题 */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <MedicineBoxOutlined style={{ fontSize: '48px', color: '#4a6ee0', marginBottom: '16px' }} />
          <Title level={2} style={{ color: '#1a73e8', marginBottom: '8px' }}>中医管理系统</Title>
          <Text type="secondary">欢迎回来，请登录您的账户</Text>
        </div>

        {/* 登录表单 */}
        <Form
          name="login-form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名!' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>记住我</Checkbox>
              </Form.Item>
              <Button type="link" onClick={handleForgotPassword} style={{ padding: 0 }}>
                忘记密码？
              </Button>
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              登录
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <Text type="secondary">还没有账户？</Text>
            <Button type="link" onClick={handleRegister} style={{ padding: '0 4px' }}>
              立即注册
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
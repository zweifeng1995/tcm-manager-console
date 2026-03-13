/**
 * 消息通知页面
 * 显示系统通知和消息
 */
import React, { useState, useMemo } from 'react';
import {
  Card,
  List,
  Typography,
  Button,
  Tag,
  Badge,
  Avatar,
  Space,
  message,
} from 'antd';
import {
  BellOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { mockNotifications } from '../utils/mockData';

const { Title, Text } = Typography;

const NotificationsPage = ({ unreadCount, markAllAsRead }) => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10; // 固定每页10条消息

  // 过滤通知
  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return notification.unread;
    if (filter === 'read') return !notification.unread;
    return true;
  });

  // 分页数据
  const paginatedNotifications = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredNotifications.slice(startIndex, startIndex + pageSize);
  }, [filteredNotifications, currentPage]);

  // 标记单个通知为已读
  const markAsRead = (id) => {
    const updatedNotifications = notifications.map(notification =>
      notification.id === id ? { ...notification, unread: false } : notification
    );
    setNotifications(updatedNotifications);
    message.success('已标记为已读');
  };

  // 标记所有为已读
  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      unread: false
    }));
    setNotifications(updatedNotifications);
    markAllAsRead();
    message.success('已标记所有消息为已读');
  };

  // 获取通知图标
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'warning':
        return <WarningOutlined style={{ color: '#faad14' }} />;
      case 'info':
      default:
        return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
    }
  };

  // 获取通知颜色
  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'success';
      case 'warning':
        return 'warning';
      case 'info':
      default:
        return 'processing';
    }
  };

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>消息通知</Title>

      {/* 通知统计和操作 */}
      <Card style={{ marginBottom: '24px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <BellOutlined style={{ fontSize: '20px', color: '#666' }} />
              <Title level={4} style={{ margin: 0 }}>
                通知中心
                <Badge
                  count={notifications.filter(n => n.unread).length}
                  overflowCount={99}
                  style={{ marginLeft: '12px' }}
                />
              </Title>
            </Space>
            <Button
              type="primary"
              onClick={handleMarkAllAsRead}
              disabled={notifications.filter(n => n.unread).length === 0}
            >
              标记全部为已读
            </Button>
          </div>

          {/* 过滤器 */}
          <Space>
            <Button
              type={filter === 'all' ? 'primary' : 'default'}
              onClick={() => {
                setFilter('all');
                setCurrentPage(1);
              }}
            >
              全部
            </Button>
            <Button
              type={filter === 'unread' ? 'primary' : 'default'}
              onClick={() => {
                setFilter('unread');
                setCurrentPage(1);
              }}
            >
              未读 ({notifications.filter(n => n.unread).length})
            </Button>
            <Button
              type={filter === 'read' ? 'primary' : 'default'}
              onClick={() => {
                setFilter('read');
                setCurrentPage(1);
              }}
            >
              已读 ({notifications.filter(n => !n.unread).length})
            </Button>
          </Space>
        </Space>
      </Card>

      {/* 通知列表 */}
      <Card>
        {filteredNotifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <BellOutlined style={{ fontSize: '48px', color: '#ccc', marginBottom: '16px' }} />
            <Title level={4} style={{ color: '#999' }}>暂无通知</Title>
            <Text type="secondary">您当前没有{filter === 'all' ? '' : filter === 'unread' ? '未读' : '已读'}通知</Text>
          </div>
        ) : (
          <List
            itemLayout="horizontal"
            dataSource={paginatedNotifications}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: filteredNotifications.length,
              showSizeChanger: false,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条通知`,
              onChange: (page) => setCurrentPage(page),
            }}
            renderItem={(notification) => (
              <List.Item
                style={{
                  backgroundColor: notification.unread ? '#f0f9ff' : 'transparent',
                  padding: '16px',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  transition: 'background-color 0.3s',
                }}
                actions={[
                  notification.unread && (
                    <Button
                      type="link"
                      size="small"
                      onClick={() => markAsRead(notification.id)}
                    >
                      标记已读
                    </Button>
                  ),
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar
                      icon={getNotificationIcon(notification.type)}
                      size="large"
                      style={{
                        backgroundColor: notification.unread ? '#e6f7ff' : '#f5f5f5',
                      }}
                    />
                  }
                  title={
                    <Space>
                      <Text strong>{notification.title}</Text>
                      {notification.unread && (
                        <Tag color="blue" size="small">未读</Tag>
                      )}
                      <Tag color={getNotificationColor(notification.type)} size="small">
                        {notification.type === 'success' ? '成功' : 
                         notification.type === 'warning' ? '警告' : '信息'}
                      </Tag>
                    </Space>
                  }
                  description={
                    <Space direction="vertical" size={4} style={{ width: '100%' }}>
                      <Text>{notification.content}</Text>
                      <Space>
                        <ClockCircleOutlined style={{ fontSize: '12px', color: '#999' }} />
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                          {notification.time}
                        </Text>
                      </Space>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>

      {/* 通知设置 */}
      <Card style={{ marginTop: '24px' }}>
        <Title level={4} style={{ marginBottom: '16px' }}>通知设置</Title>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>系统通知</Text>
            <Button type="link" onClick={() => message.info('通知设置功能开发中')}>
              配置
            </Button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>邮件提醒</Text>
            <Button type="link" onClick={() => message.info('邮件设置功能开发中')}>
              配置
            </Button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>推送通知</Text>
            <Button type="link" onClick={() => message.info('推送设置功能开发中')}>
              配置
            </Button>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default NotificationsPage;
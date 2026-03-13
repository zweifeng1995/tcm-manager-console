/**
 * 顶部导航栏组件
 * 显示Logo、用户信息和通知/设置按钮
 */
import React from 'react';
import { Layout, Avatar, Badge, Button, Tooltip, Space } from 'antd';
import { MedicineBoxOutlined, BellOutlined, SettingOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons';

const { Header: AntHeader } = Layout;

const Header = ({ userInfo, unreadNotifications, onSwitchPage, onLogout }) => {
  return (
    <AntHeader
      style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        borderBottom: '1px solid #f0f0f0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: '64px',
      }}
    >
      {/* Logo和标题 */}
      <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => onSwitchPage('home')}>
        <MedicineBoxOutlined style={{ fontSize: '24px', color: '#4a6ee0', marginRight: '10px' }} />
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>中医管理系统</span>
      </div>

      {/* 右侧操作区 */}
      <Space size="middle">
        {/* 消息通知按钮 */}
        <Tooltip title="消息通知">
          <Badge count={unreadNotifications} overflowCount={99}>
            <Button
              type="text"
              icon={<BellOutlined style={{ fontSize: '18px' }} />}
              onClick={() => onSwitchPage('notifications')}
            />
          </Badge>
        </Tooltip>

        {/* 系统设置按钮 */}
        <Tooltip title="系统设置">
          <Button
            type="text"
            icon={<SettingOutlined style={{ fontSize: '18px' }} />}
            onClick={() => onSwitchPage('settings')}
          />
        </Tooltip>

        {/* 用户信息 */}
        <Tooltip title={`${userInfo.name} - 点击查看用户信息`}>
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => onSwitchPage('user')}>
            <Avatar
              style={{ backgroundColor: '#4a6ee0', marginRight: '8px' }}
              size="small"
            >
              {userInfo.avatar}
            </Avatar>
            <span style={{ fontSize: '14px', color: '#666' }}>{userInfo.name}</span>
          </div>
        </Tooltip>

        {/* 退出登录按钮 */}
        <Tooltip title="退出登录">
          <Button
            type="text"
            danger
            icon={<LogoutOutlined />}
            onClick={onLogout}
          />
        </Tooltip>
      </Space>
    </AntHeader>
  );
};

export default Header;
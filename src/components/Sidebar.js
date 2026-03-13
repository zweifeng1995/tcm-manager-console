/**
 * 侧边栏导航组件
 * 提供系统主要功能的导航菜单
 */
import React from 'react';
import { Layout, Menu } from 'antd';
import {
  HomeOutlined,
  MedicineBoxOutlined,
  FileTextOutlined,
  RobotOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

// 导航菜单配置
const menuItems = [
  {
    key: 'home',
    icon: <HomeOutlined />,
    label: '主页',
  },
  {
    key: 'herbs',
    icon: <MedicineBoxOutlined />,
    label: '药材库',
  },
  {
    key: 'prescriptions',
    icon: <FileTextOutlined />,
    label: '药方库',
  },
  {
    key: 'agent',
    icon: <RobotOutlined />,
    label: '中医智能体',
  },
];

const Sidebar = ({ activePage, onSwitchPage, collapsed, onCollapse }) => {
  // 处理菜单点击
  const handleMenuClick = (e) => {
    onSwitchPage(e.key);
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      style={{
        background: '#fff',
        boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
        overflow: 'auto',
        height: 'calc(100vh - 64px)',
        position: 'fixed',
        left: 0,
        top: 64,
        bottom: 0,
        zIndex: 10,
      }}
      width={220}
      collapsedWidth={80}
    >
      <div style={{ padding: '24px 16px 16px', borderBottom: '1px solid #eee' }}>
        {!collapsed ? (
          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#555' }}>功能导航</div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <MedicineBoxOutlined style={{ fontSize: '20px', color: '#555' }} />
          </div>
        )}
      </div>
      
      <Menu
        mode="inline"
        selectedKeys={[activePage]}
        onClick={handleMenuClick}
        items={menuItems}
        style={{
          borderRight: 0,
          marginTop: '8px',
        }}
      />
    </Sider>
  );
};

export default Sidebar;
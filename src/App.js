/**
 * 主应用组件
 * 负责整体布局和页面路由
 */
import React, { useState, useEffect } from 'react';
import { Layout, message } from 'antd';
import { MedicineBoxOutlined, HomeOutlined, FileTextOutlined, RobotOutlined, BellOutlined, SettingOutlined, UserOutlined, LoginOutlined } from '@ant-design/icons';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import HerbsPage from './pages/HerbsPage';
import PrescriptionsPage from './pages/PrescriptionsPage';
import AgentPage from './pages/AgentPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import UserPage from './pages/UserPage';
import { mockHerbs, mockPrescriptions } from './utils/mockData';
import './styles.css';

const { Content } = Layout;

function App() {
  // 当前活动页面
  const [activePage, setActivePage] = useState('home');
  // 用户登录状态
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // 侧边栏折叠状态
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // 模拟数据状态
  const [herbs, setHerbs] = useState(mockHerbs);
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);
  // 未读消息数量
  const [unreadNotifications, setUnreadNotifications] = useState(5);
  // 用户信息
  const [userInfo, setUserInfo] = useState({
    name: '管理员',
    avatar: '管'
  });

  // 初始化检查登录状态
  useEffect(() => {
    const savedLoginState = localStorage.getItem('tcm_isLoggedIn');
    if (savedLoginState === 'true') {
      setIsLoggedIn(true);
    } else {
      // 如果未登录，显示登录页面
      setActivePage('login');
    }
  }, []);

  // 处理登录
  const handleLogin = (username, password, rememberMe) => {
    // 模拟登录验证
    if (username && password) {
      setIsLoggedIn(true);
      if (rememberMe) {
        localStorage.setItem('tcm_isLoggedIn', 'true');
      }
      setActivePage('home');
      message.success('登录成功！');
    } else {
      message.error('请输入用户名和密码');
    }
  };

  // 处理登出
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('tcm_isLoggedIn');
    setActivePage('login');
    message.success('已退出登录');
  };

  // 切换页面
  const switchPage = (page) => {
    setActivePage(page);
  };

  // 更新药材数据
  const updateHerbs = (updatedHerbs) => {
    setHerbs(updatedHerbs);
  };

  // 更新药方数据
  const updatePrescriptions = (updatedPrescriptions) => {
    setPrescriptions(updatedPrescriptions);
  };

  // 标记所有通知为已读
  const markAllNotificationsAsRead = () => {
    setUnreadNotifications(0);
    message.success('已标记所有消息为已读');
  };

  // 如果未登录且当前不是登录页面，显示登录页面
  if (!isLoggedIn && activePage !== 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  // 渲染当前页面
  const renderPage = () => {
    switch (activePage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'home':
        return <HomePage onSwitchPage={switchPage} />;
      case 'herbs':
        return (
          <HerbsPage
            herbs={herbs}
            updateHerbs={updateHerbs}
            prescriptions={prescriptions}
            updatePrescriptions={updatePrescriptions}
          />
        );
      case 'prescriptions':
        return (
          <PrescriptionsPage
            prescriptions={prescriptions}
            updatePrescriptions={updatePrescriptions}
            herbs={herbs}
          />
        );
      case 'agent':
        return <AgentPage />;
      case 'notifications':
        return (
          <NotificationsPage
            unreadCount={unreadNotifications}
            markAllAsRead={markAllNotificationsAsRead}
          />
        );
      case 'settings':
        return <SettingsPage onLogout={handleLogout} />;
      case 'user':
        return <UserPage userInfo={userInfo} onUpdateUserInfo={setUserInfo} />;
      default:
        return <HomePage />;
    }
  };

  // 如果当前是登录页面，直接渲染登录页面
  if (activePage === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout className="app-container" style={{ minHeight: '100vh' }}>
      {/* 顶部导航栏 */}
      <Header
        userInfo={userInfo}
        unreadNotifications={unreadNotifications}
        onSwitchPage={switchPage}
        onLogout={handleLogout}
      />

      <Layout>
        {/* 侧边栏 */}
        <Sidebar
          activePage={activePage}
          onSwitchPage={switchPage}
          collapsed={sidebarCollapsed}
          onCollapse={setSidebarCollapsed}
        />

        {/* 主内容区域 */}
        <Layout style={{ 
          padding: '24px',
          marginLeft: sidebarCollapsed ? '80px' : '220px',
          transition: 'margin-left 0.2s cubic-bezier(0.2, 0, 0, 1)'
        }}>
          <Content style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
            {renderPage()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}

export default App;
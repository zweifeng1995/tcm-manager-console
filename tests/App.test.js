/**
 * 主应用组件测试
 * 测试应用的基本渲染和功能
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock localStorage
const mockLocalStorage = (() => {
  let store = {};
  return {
    getItem: jest.fn(key => store[key] || null),
    setItem: jest.fn((key, value) => {
      store[key] = value.toString();
    }),
    removeItem: jest.fn(key => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

describe('App Component', () => {
  beforeEach(() => {
    // 清除所有mock
    jest.clearAllMocks();
    localStorage.clear();
  });

  test('渲染登录页面当用户未登录', () => {
    render(<App />);
    
    // 检查登录页面元素
    expect(screen.getByText('中医管理系统')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('用户名')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('密码')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /登录/i })).toBeInTheDocument();
  });

  test('登录后显示主页面', async () => {
    // 模拟登录状态
    localStorage.setItem('tcm_isLoggedIn', 'true');
    
    render(<App />);
    
    // 检查主页面元素
    await waitFor(() => {
      expect(screen.getByText('中医管理系统')).toBeInTheDocument();
      expect(screen.getByText('主页')).toBeInTheDocument();
      expect(screen.getByText('药材库')).toBeInTheDocument();
      expect(screen.getByText('药方库')).toBeInTheDocument();
    });
  });

  test('登录表单提交', async () => {
    render(<App />);
    
    // 获取表单元素
    const usernameInput = screen.getByPlaceholderText('用户名');
    const passwordInput = screen.getByPlaceholderText('密码');
    const loginButton = screen.getByRole('button', { name: /登录/i });
    
    // 输入测试数据
    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'testpass' } });
    
    // 提交表单
    fireEvent.click(loginButton);
    
    // 检查是否尝试登录
    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledWith('tcm_isLoggedIn', 'true');
    });
  });

  test('侧边栏导航功能', async () => {
    // 模拟登录状态
    localStorage.setItem('tcm_isLoggedIn', 'true');
    
    render(<App />);
    
    // 等待页面加载
    await waitFor(() => {
      expect(screen.getByText('主页')).toBeInTheDocument();
    });
    
    // 点击药材库导航
    const herbsNav = screen.getByText('药材库');
    fireEvent.click(herbsNav);
    
    // 检查是否切换到药材库页面
    await waitFor(() => {
      expect(screen.getByText('药材库管理')).toBeInTheDocument();
    });
  });
});

describe('组件完整性测试', () => {
  test('所有主要组件都能导入', () => {
    // 测试组件导入是否正常
    expect(() => require('./App')).not.toThrow();
    expect(() => require('./components/Header')).not.toThrow();
    expect(() => require('./components/Sidebar')).not.toThrow();
    expect(() => require('./pages/LoginPage')).not.toThrow();
    expect(() => require('./pages/HomePage')).not.toThrow();
    expect(() => require('./pages/HerbsPage')).not.toThrow();
    expect(() => require('./pages/PrescriptionsPage')).not.toThrow();
  });
});

// 辅助函数测试
describe('工具函数测试', () => {
  test('模拟数据加载', () => {
    const mockData = require('./utils/mockData');
    
    expect(mockData.mockHerbs).toBeDefined();
    expect(mockData.mockPrescriptions).toBeDefined();
    expect(mockData.mockNotifications).toBeDefined();
    expect(mockData.PROPERTIES).toBeDefined();
    
    // 检查数据结构
    expect(Array.isArray(mockData.mockHerbs)).toBe(true);
    expect(mockData.mockHerbs.length).toBeGreaterThan(0);
    
    // 检查药材对象结构
    const herb = mockData.mockHerbs[0];
    expect(herb).toHaveProperty('id');
    expect(herb).toHaveProperty('name');
    expect(herb).toHaveProperty('category1');
    expect(herb).toHaveProperty('properties');
  });
});
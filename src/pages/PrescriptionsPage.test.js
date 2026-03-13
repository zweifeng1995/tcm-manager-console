/**
 * 药方库页面组件测试
 * 测试药方库的基本功能和交互
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PrescriptionsPage from './PrescriptionsPage';
import { mockPrescriptions, mockHerbs } from '../utils/mockData';

// 模拟props函数
const mockUpdatePrescriptions = jest.fn();

describe('PrescriptionsPage Component', () => {
  const defaultProps = {
    prescriptions: mockPrescriptions,
    updatePrescriptions: mockUpdatePrescriptions,
    herbs: mockHerbs,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('渲染药方库页面', () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 检查页面标题
    expect(screen.getByText('药方库管理')).toBeInTheDocument();

    // 检查搜索框
    expect(screen.getByPlaceholderText('搜索药方名、描述或药材...')).toBeInTheDocument();

    // 检查添加药方按钮
    expect(screen.getByRole('button', { name: /添加药方/i })).toBeInTheDocument();

    // 检查药方卡片
    expect(screen.getByText('四君子汤')).toBeInTheDocument();
    expect(screen.getByText('六味地黄丸')).toBeInTheDocument();
    expect(screen.getByText('桂枝汤')).toBeInTheDocument();
    expect(screen.getByText('逍遥散')).toBeInTheDocument();
  });

  test('搜索功能', () => {
    render(<PrescriptionsPage {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('搜索药方名、描述或药材...');

    // 输入搜索词
    fireEvent.change(searchInput, { target: { value: '四君子' } });

    // 检查筛选结果
    expect(screen.getByText('四君子汤')).toBeInTheDocument();
    expect(screen.queryByText('六味地黄丸')).not.toBeInTheDocument();
    expect(screen.queryByText('桂枝汤')).not.toBeInTheDocument();

    // 清空搜索
    fireEvent.change(searchInput, { target: { value: '' } });
    expect(screen.getByText('逍遥散')).toBeInTheDocument();
  });

  test('添加药方按钮打开模态框', async () => {
    render(<PrescriptionsPage {...defaultProps} />);

    const addButton = screen.getByRole('button', { name: /添加药方/i });
    fireEvent.click(addButton);

    // 检查模态框标题
    await waitFor(() => {
      expect(screen.getByText('添加新药方')).toBeInTheDocument();
    });

    // 检查表单字段
    expect(screen.getByLabelText('药方名称')).toBeInTheDocument();
    expect(screen.getByLabelText('功效')).toBeInTheDocument();
  });

  test('编辑药方功能', async () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 查找编辑按钮（第一个药方）
    const editButtons = screen.getAllByRole('button', { name: /编辑/i });
    fireEvent.click(editButtons[0]);

    // 检查模态框标题变为编辑
    await waitFor(() => {
      expect(screen.getByText('编辑药方')).toBeInTheDocument();
    });

    // 检查表单已填充数据
    const nameInput = screen.getByLabelText('药方名称');
    expect(nameInput.value).toBe('四君子汤');
  });

  test('删除药方功能', async () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 查找删除按钮（第一个药方）
    const deleteButtons = screen.getAllByRole('button', { name: /删除/i });
    fireEvent.click(deleteButtons[0]);

    // 确认删除弹窗会出现（需要模拟用户确认）
    // 这里测试删除按钮点击后是否触发相应函数
    // 实际测试中可以使用jest.mock模拟Popconfirm
  });

  test('药方卡片选中功能 - 只变边框颜色', () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 获取第一个药方卡片
    const prescriptionCard = screen.getByText('四君子汤').closest('.prescription-card');

    // 初始状态不应有选中样式
    expect(prescriptionCard).toHaveStyle('border: 1px solid #eaeaea');

    // 点击卡片选中
    fireEvent.click(prescriptionCard);

    // 检查边框颜色变化（变为蓝色）
    expect(prescriptionCard).toHaveStyle('border: 2px solid #4a6ee0');

    // 再次点击取消选中
    fireEvent.click(prescriptionCard);
    expect(prescriptionCard).toHaveStyle('border: 1px solid #eaeaea');
  });

  test('批量删除功能', () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 初始批量删除按钮应为禁用状态
    const batchDeleteButton = screen.getByRole('button', { name: /批量删除/i });
    expect(batchDeleteButton).toBeDisabled();

    // 选中一个药方
    const firstCard = screen.getByText('四君子汤').closest('.prescription-card');
    fireEvent.click(firstCard);

    // 批量删除按钮应变为可用
    expect(batchDeleteButton).not.toBeDisabled();

    // 检查按钮文本显示选中数量
    expect(screen.getByText('批量删除 (1)')).toBeInTheDocument();
  });

  test('全选功能', () => {
    render(<PrescriptionsPage {...defaultProps} />);

    // 查找全选复选框
    const selectAllCheckbox = screen.getByRole('checkbox', { name: /全选/i });

    // 初始未选中
    expect(selectAllCheckbox).not.toBeChecked();

    // 点击全选
    fireEvent.click(selectAllCheckbox);

    // 应选中所有药方
    const batchDeleteButton = screen.getByRole('button', { name: /批量删除/i });
    expect(batchDeleteButton).not.toBeDisabled();
    expect(batchDeleteButton).toHaveTextContent(`批量删除 (${mockPrescriptions.length})`);

    // 再次点击取消全选
    fireEvent.click(selectAllCheckbox);
    expect(batchDeleteButton).toBeDisabled();
  });

  test('分页功能', () => {
    // 创建更多药方数据测试分页
    const manyPrescriptions = Array.from({ length: 25 }, (_, index) => ({
      id: index + 100,
      name: `测试药方 ${index + 1}`,
      description: `描述 ${index + 1}`,
      efficacy: '测试功效',
      indications: '测试主治',
      usage: '测试用法',
      herbs: [],
    }));

    render(
      <PrescriptionsPage
        prescriptions={manyPrescriptions}
        updatePrescriptions={mockUpdatePrescriptions}
        herbs={mockHerbs}
      />
    );

    // 检查分页控件显示
    expect(screen.getByText(/每页显示：/i)).toBeInTheDocument();
    expect(screen.getByText(/共 25 条记录/i)).toBeInTheDocument();

    // 检查分页下拉框
    const pageSizeSelect = screen.getByText('20');
    expect(pageSizeSelect).toBeInTheDocument();
  });

  test('无数据时显示空状态', () => {
    render(
      <PrescriptionsPage
        prescriptions={[]}
        updatePrescriptions={mockUpdatePrescriptions}
        herbs={mockHerbs}
      />
    );

    // 检查空状态提示
    expect(screen.getByText('暂无药方数据')).toBeInTheDocument();
    expect(screen.getByText('点击"添加药方"按钮创建第一个药方')).toBeInTheDocument();
  });
});

// 测试组件导入
describe('PrescriptionsPage 组件完整性', () => {
  test('组件能够正常导入', () => {
    expect(() => require('./PrescriptionsPage')).not.toThrow();
  });
});
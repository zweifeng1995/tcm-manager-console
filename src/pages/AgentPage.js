/**
 * 中医智能体页面
 * 提供AI辅助的中医咨询和问答功能
 */
import React, { useState, useRef, useEffect } from 'react';
import {
  Card,
  Input,
  Button,
  Space,
  Typography,
  Avatar,
  List,
  message,
  Spin,
} from 'antd';
import {
  SendOutlined,
  RobotOutlined,
  UserOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;

// 模拟AI回复
const getAIResponse = (userMessage) => {
  const responses = [
    "根据中医理论，您描述的症状可能属于风寒感冒。建议使用麻黄汤或桂枝汤，具体需根据脉象和舌象辨证施治。",
    "脾胃虚弱是常见的中医证型，可以考虑使用四君子汤或补中益气汤健脾益气。平时饮食宜清淡易消化，避免生冷油腻。",
    "肝肾阴虚常表现为头晕耳鸣、腰膝酸软，六味地黄丸是经典方剂。同时注意休息，避免过度劳累。",
    "您提到的失眠多梦可能与心脾两虚有关，归脾汤可能适用。建议配合针灸治疗，效果更佳。",
    "气滞血瘀是许多慢性病的病机，可以考虑使用血府逐瘀汤活血化瘀。同时适当运动，保持心情舒畅。",
    "根据您描述的舌苔厚腻、脉滑，可能属于痰湿内阻，二陈汤或温胆汤可能适用。建议减少肥甘厚味摄入。",
    "肾阳虚表现为畏寒肢冷、腰膝冷痛，金匮肾气丸是常用方剂。平时可适当食用温补食物如羊肉、韭菜。",
    "您提到的过敏症状可能与肺卫不固有关，玉屏风散益气固表效果良好。同时注意避免接触过敏原。",
  ];

  // 简单的关键词匹配
  const message = userMessage.toLowerCase();
  if (message.includes('感冒') || message.includes('发热')) {
    return responses[0];
  } else if (message.includes('脾胃') || message.includes('消化')) {
    return responses[1];
  } else if (message.includes('肾') || message.includes('腰膝')) {
    return responses[2];
  } else if (message.includes('失眠') || message.includes('睡眠')) {
    return responses[3];
  } else if (message.includes('疼痛') || message.includes('瘀血')) {
    return responses[4];
  } else if (message.includes('痰') || message.includes('湿')) {
    return responses[5];
  } else if (message.includes('阳虚') || message.includes('畏寒')) {
    return responses[6];
  } else if (message.includes('过敏') || message.includes('鼻炎')) {
    return responses[7];
  }

  // 默认随机回复
  return responses[Math.floor(Math.random() * responses.length)];
};

// 初始消息
const initialMessages = [
  {
    id: 1,
    sender: 'ai',
    content: '您好！我是中医智能体，可以帮助您解答中医相关问题，分析症状，推荐方剂等。请问有什么可以帮您的吗？',
    time: '刚刚',
  },
];

const AgentPage = () => {
  // 状态管理
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // 当消息更新时滚动到底部
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 发送消息
  const sendMessage = () => {
    if (!inputValue.trim()) {
      message.warning('请输入消息内容');
      return;
    }

    // 添加用户消息
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      content: inputValue,
      time: '刚刚',
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setLoading(true);

    // 模拟AI思考时间
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        sender: 'ai',
        content: getAIResponse(inputValue),
        time: '刚刚',
      };

      setMessages(prev => [...prev, aiResponse]);
      setLoading(false);
    }, 1000);
  };

  // 清空对话
  const clearChat = () => {
    Modal.confirm({
      title: '确认清空对话',
      content: '确定要清空所有对话记录吗？此操作不可恢复。',
      okText: '清空',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        setMessages(initialMessages);
        message.success('对话已清空');
      },
    });
  };

  // 处理键盘事件
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 渲染消息项
  const renderMessage = (msg) => {
    const isAI = msg.sender === 'ai';

    return (
      <div
        key={msg.id}
        style={{
          display: 'flex',
          marginBottom: '16px',
          justifyContent: isAI ? 'flex-start' : 'flex-end',
        }}
      >
        {isAI && (
          <Avatar
            icon={<RobotOutlined />}
            style={{ backgroundColor: '#4a6ee0', marginRight: '12px' }}
          />
        )}
        
        <div
          style={{
            maxWidth: '70%',
            backgroundColor: isAI ? '#f0f5ff' : '#4a6ee0',
            color: isAI ? '#333' : '#fff',
            padding: '12px 16px',
            borderRadius: isAI ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
            border: isAI ? '1px solid #d0e0ff' : 'none',
          }}
        >
          {isAI && (
            <div style={{ marginBottom: '4px' }}>
              <Text strong style={{ color: '#4a6ee0' }}>中医智能体</Text>
            </div>
          )}
          <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
          <div style={{ textAlign: 'right', marginTop: '4px' }}>
            <Text style={{ fontSize: '12px', color: isAI ? '#999' : 'rgba(255,255,255,0.8)' }}>
              {msg.time}
            </Text>
          </div>
        </div>

        {!isAI && (
          <Avatar
            icon={<UserOutlined />}
            style={{ backgroundColor: '#666', marginLeft: '12px' }}
          />
        )}
      </div>
    );
  };

  return (
    <div>
      {/* 页面标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>中医智能体</Title>

      {/* 聊天容器 */}
      <Card
        style={{
          height: '600px',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
        }}
        bodyStyle={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}
      >
        {/* 消息区域 */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            backgroundColor: '#fafafa',
          }}
        >
          {messages.map(renderMessage)}
          
          {/* 加载指示器 */}
          {loading && (
            <div style={{ display: 'flex', marginBottom: '16px' }}>
              <Avatar
                icon={<RobotOutlined />}
                style={{ backgroundColor: '#4a6ee0', marginRight: '12px' }}
              />
              <div
                style={{
                  backgroundColor: '#f0f5ff',
                  padding: '12px 16px',
                  borderRadius: '18px 18px 18px 4px',
                  border: '1px solid #d0e0ff',
                }}
              >
                <Space>
                  <Spin size="small" />
                  <Text type="secondary">正在思考...</Text>
                </Space>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* 输入区域 */}
        <div
          style={{
            borderTop: '1px solid #eee',
            padding: '16px',
            backgroundColor: '#fff',
          }}
        >
          <Space direction="vertical" style={{ width: '100%' }}>
            <TextArea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入您的问题，例如：风寒感冒应该用什么中药？按Enter发送，Shift+Enter换行..."
              autoSize={{ minRows: 2, maxRows: 4 }}
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                提示：中医智能体仅供参考，具体用药请咨询专业医师
              </Text>
              <Space>
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={clearChat}
                >
                  清空
                </Button>
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  onClick={sendMessage}
                  loading={loading}
                >
                  发送
                </Button>
              </Space>
            </div>
          </Space>
        </div>
      </Card>

      {/* 使用提示 */}
      <Card style={{ marginTop: '24px' }}>
        <Title level={4} style={{ marginBottom: '16px' }}>使用提示</Title>
        <List
          size="small"
          dataSource={[
            '可以询问中医症状、方剂推荐、药材功效等问题',
            '智能体会根据中医经典理论和临床经验提供建议',
            '所有回答仅供参考，具体诊疗请咨询专业中医师',
            '您可以描述具体症状、舌象、脉象等信息，获得更精准的建议',
            '支持多轮对话，智能体会记住之前的对话上下文',
          ]}
          renderItem={(item) => (
            <List.Item>
              <Text>• {item}</Text>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

// 由于上面使用了Modal，需要在这里导入
import { Modal } from 'antd';

export default AgentPage;
/**
 * 主页组件
 * 显示系统概览和统计信息
 */
import React from 'react';
import { Card, Row, Col, Typography, Space } from 'antd';
import { MedicineBoxOutlined, BookOutlined, HistoryOutlined, FileTextOutlined, RobotOutlined, SettingOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

// 统计卡片数据
const statCards = [
  {
    id: 1,
    icon: <MedicineBoxOutlined style={{ fontSize: '24px', color: '#4a6ee0' }} />,
    title: '药材总数',
    value: '1,248',
    description: '种常用中药材',
    color: '#4a6ee0',
  },
  {
    id: 2,
    icon: <FileTextOutlined style={{ fontSize: '24px', color: '#2da44e' }} />,
    title: '经典药方',
    value: '586',
    description: '个经典方剂',
    color: '#2da44e',
  },
  {
    id: 3,
    icon: <BookOutlined style={{ fontSize: '24px', color: '#f6ad55' }} />,
    title: '中医典籍',
    value: '89',
    description: '部重要著作',
    color: '#f6ad55',
  },
  {
    id: 4,
    icon: <HistoryOutlined style={{ fontSize: '24px', color: '#dd6b20' }} />,
    title: '历史传承',
    value: '3,000+',
    description: '年医学历史',
    color: '#dd6b20',
  },
];

const HomePage = ({ onSwitchPage }) => {
  return (
    <div>
      {/* 标题 */}
      <Title level={2} style={{ marginBottom: '24px' }}>中医管理系统</Title>

      {/* 中医简介 */}
      <Card style={{ marginBottom: '24px' }}>
        <Title level={3} style={{ color: '#1a73e8', marginBottom: '16px' }}>中医简介</Title>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医是中国传统医学，具有数千年的历史。它以阴阳五行学说为基础理论，通过望、闻、问、切四诊合参的方法，探求病因、病性、病位，分析病机及人体内五脏六腑、经络关节、气血津液的变化，判断邪正消长，进而得出病名，归纳出证型，以辨证论治原则，制定"汗、吐、下、和、温、清、补、消"等治法。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医理论体系的形成可以追溯到先秦时期，《黄帝内经》成书于战国至汉代，奠定了中医的理论基础。该书系统阐述了阴阳五行、藏象经络、病因病机、诊法治则、预防养生等内容，成为中医理论的核心。汉代张仲景的《伤寒杂病论》创立了六经辨证体系，为中医临床治疗提供了系统的辨证论治方法。唐代孙思邈的《千金要方》和《千金翼方》集唐以前医药学之大成，强调医德修养和临床实践。明代李时珍的《本草纲目》则是对中药学的全面总结，收录药物1892种，附方11096首，成为中药学的经典著作。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医的核心理论包括阴阳学说、五行学说、藏象学说、经络学说、气血津液理论等。阴阳学说认为万物皆有阴阳两个方面，阴阳平衡是健康的基础，阴阳失调则是疾病的根源。五行学说将自然界的事物分为木、火、土、金、水五类，并以相生相克的关系说明事物之间的相互联系和变化规律。藏象学说以五脏（肝、心、脾、肺、肾）为中心，通过经络联系六腑（胆、小肠、胃、大肠、膀胱、三焦）、五官、九窍、四肢百骸，形成以心为主导的有机整体。经络是运行气血、联系脏腑和体表及全身各部的通道，是人体功能的调控系统。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医诊断方法主要包括望、闻、问、切四诊。望诊是观察患者的神、色、形、态等外部表现；闻诊包括听声音和嗅气味；问诊是询问病史、症状、生活习惯等；切诊包括脉诊和按诊，特别是脉诊在中医诊断中占有重要地位，通过触摸桡动脉的搏动来判断脏腑气血的盛衰和病邪的性质。四诊合参，综合分析，才能准确判断病情。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医治疗强调"辨证论治"，即根据患者的症状、体征，分析病因、病性、病位，确定证型，然后制定相应的治疗方法。治疗手段丰富多样，包括中药、针灸、推拿、按摩、拔罐、刮痧、气功、食疗等。中药治疗以方剂为主，根据君臣佐使的原则配伍药物，注重药物的性味归经和相互作用。针灸疗法通过刺激特定的穴位，调节经络气血，达到治疗疾病的目的。推拿按摩则通过手法作用于人体体表特定部位，调节机体生理病理状况，达到治疗目的。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          中医注重"治未病"，即预防为主的思想，强调养生保健，防病于未然。养生包括精神调摄、饮食有节、起居有常、劳逸适度、顺应自然等方面。中医还强调个体化治疗，同样的疾病在不同的人身上可能有不同的表现和治疗方法，体现了"同病异治，异病同治"的原则。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify', marginBottom: '16px' }}>
          在现代医学发展的今天，中医仍然发挥着重要作用。中西医结合已经成为中国医疗卫生事业的重要特色，许多西医难以解决的疑难杂症，通过中医治疗取得了良好效果。中医在慢性病管理、康复医学、老年医学、亚健康调理等领域具有独特优势。同时，中医药研究不断深入，中药有效成分的提取、药理作用的研究、针灸机理的探讨等方面都取得了显著进展。
        </Paragraph>

        <Paragraph style={{ textAlign: 'justify' }}>
          本系统旨在传承和发展中医宝贵经验，通过数字化管理药材库和药方库，辅助中医师和中医药学习者更好地掌握和应用中医药知识，促进中医药事业的创新发展。系统提供了全面的药材信息管理、经典药方查询、药方配伍分析等功能，是中医药现代化管理的重要工具。
        </Paragraph>
      </Card>

      {/* 统计信息 */}
      <Title level={4} style={{ marginBottom: '16px' }}>系统统计</Title>
      <Row gutter={[16, 16]}>
        {statCards.map((stat) => (
          <Col key={stat.id} xs={24} sm={12} md={6}>
            <Card
              style={{
                background: `linear-gradient(135deg, ${stat.color}10 0%, ${stat.color}05 100%)`,
                border: `1px solid ${stat.color}20`,
                borderRadius: '8px',
              }}
              bodyStyle={{ padding: '16px' }}
            >
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <Space size="middle" align="start">
                  {stat.icon}
                  <div>
                    <Text type="secondary" style={{ fontSize: '14px' }}>{stat.title}</Text>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: stat.color, margin: '8px 0' }}>
                      {stat.value}
                    </div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>{stat.description}</Text>
                  </div>
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 快速导航 */}
      <Card style={{ marginTop: '24px' }}>
        <Title level={4} style={{ marginBottom: '16px' }}>快速开始</Title>
        <Paragraph type="secondary" style={{ marginBottom: '16px' }}>
          选择以下功能快速开始使用系统：
        </Paragraph>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card
              hoverable
              onClick={() => onSwitchPage && onSwitchPage('herbs')}
              style={{ textAlign: 'center' }}
            >
              <MedicineBoxOutlined style={{ fontSize: '32px', color: '#4a6ee0', marginBottom: '12px' }} />
              <Title level={5}>药材库</Title>
              <Text type="secondary">管理中药材信息</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card
              hoverable
              onClick={() => onSwitchPage && onSwitchPage('prescriptions')}
              style={{ textAlign: 'center' }}
            >
              <FileTextOutlined style={{ fontSize: '32px', color: '#2da44e', marginBottom: '12px' }} />
              <Title level={5}>药方库</Title>
              <Text type="secondary">管理经典药方</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card
              hoverable
              onClick={() => onSwitchPage && onSwitchPage('agent')}
              style={{ textAlign: 'center' }}
            >
              <RobotOutlined style={{ fontSize: '32px', color: '#f6ad55', marginBottom: '12px' }} />
              <Title level={5}>中医智能体</Title>
              <Text type="secondary">AI辅助诊断</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card
              hoverable
              onClick={() => onSwitchPage && onSwitchPage('settings')}
              style={{ textAlign: 'center' }}
            >
              <SettingOutlined style={{ fontSize: '32px', color: '#dd6b20', marginBottom: '12px' }} />
              <Title level={5}>系统设置</Title>
              <Text type="secondary">个性化配置</Text>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default HomePage;
"use client"
import { Card, Space, Typography, Col, Row, Divider, Button, Flex, Tag } from "antd"
const { Title, Text } = Typography

import {
  DollarCircleOutlined,
  ReadOutlined,
} from "@ant-design/icons"

import CircleStatistic from "@/components/CircleStatistic"

function Tuition() {
    const tuition = [
        {
            title: 'Uang SPP',
            total: 'Rp. 100.000.001',
            tag: <Tag color="gold">Due in 1 week</Tag>
        },
        {
            title: 'Uang DP',
            total: 'Rp. 5.000',
            tag: <Tag color="blue">Payed</Tag>
        },
        {
            title: 'Uang Jajan',
            total: 'Rp. 1',
            tag: <Tag color="green">Given</Tag>
        }
    ]

    const courses = [
        {
            course: 'Jawasikirip',
            percentage: 87
        },
        {
            course: 'Tukang PHP',
            percentage: 10
        }
    ]
    return (
        <Col xs={24} lg={16}>
            <Title level={4}>Finance</Title>

            <Row gutter={16} style={{ marginBottom: 24 }}>
            {
                tuition.map(t => (
                    <Col xs={24} md={8}>
                        <Card
                            style={{ borderRadius: 12, textAlign: "center" }}
                            
                            styles={{
                                body: {
                                    padding: "16px 24px",
                                }
                            }}
                        >
                            <DollarCircleOutlined style={{ fontSize: 32, color: "#6b45bb" }} />
                            <Title level={4} style={{ margin: "8px 0" }}>{ t.total }</Title>
                            <Text type="secondary">{ t.title }</Text>
                            <br />
                            <br />
                            { t.tag }
                        </Card>
                    </Col>
                ))
            }
            </Row>

            <Divider style={{ margin: "16px 0" }} />

            <Title level={4}>
                Enrolled Courses{" "}
                <a href="#" style={{ float: "right", fontSize: 14 }}>See all</a>
            </Title>

            <Row gutter={16}>
            {
                courses.map(c => (
                    <Col xs={24} md={12}>
                        <Card
                            style={{
                            background: "#e6f7ff",
                            borderRadius: 12,
                            boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                            }}
                        >
                            <Flex justify="space-between">
                                <Space direction="vertical" size="small">
                                    <ReadOutlined style={{ fontSize: 40, color: "#1890ff" }} />
                                    <Title level={5}>{ c.course }</Title>
                                    <Button type="primary" shape="round">
                                        View
                                    </Button>
                                </Space>

                                <CircleStatistic percentage={c.percentage} />
                            </Flex>
                        </Card>
                    </Col>
                ))
            }
            </Row>
        </Col>
    )
}

export default Tuition

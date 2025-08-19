"use client"
import { Card, Space, Typography, Col, Divider, Avatar, Button } from "antd"
const { Title, Text, Paragraph } = Typography

import {
  GithubOutlined,
  YoutubeOutlined,
  OpenAIOutlined
} from "@ant-design/icons"

function Notification() {
    const notif = [
        {
            title: 'SPP or di kick',
            content: 'Bayar uang SPP ya dek, kalau gamau di kick'
        },
        {
            title: 'Hari ini ulangan',
            content: 'Jangan lupa belajar anak anak'
        }
    ]

    const sources = [
        {
            name: 'Github',
            link: 'https://github.com/dashboard',
            icon: <GithubOutlined />
        },
        {
            name: 'YouTube',
            link: 'https://www.youtube.com',
            icon: <YoutubeOutlined />
        },
        {
            name: 'Gemini',
            link: 'https://gemini.google.com/app',
            icon: <OpenAIOutlined />
        }
    ]
    return (
        <Col xs={24} lg={8}>
            <Title level={4}>Study Sources</Title>
            <Space size="middle" style={{ marginBottom: 24, display: 'flex' }}>
            {
                sources.map(s => (
                    <a href={s.link} target="_blank">
                        <Space direction="vertical">
                            <Button type="primary" shape="circle" icon={s.icon} />
                            <Text>{ s.name }</Text>
                        </Space>
                    </a>
                ))
            }
            </Space>

            <Divider style={{ margin: "16px 0" }} />

            <Title level={4}>Notification</Title>

            {
                notif.map(n => (
                    <Card style={{ borderRadius: 12 }}>
                        <Title level={5} style={{ margin: 0 }}>{ n.title }</Title>
                        <Paragraph type="secondary" style={{ margin: 0 }} copyable>{ n.content }</Paragraph>
                    </Card>
                ))
            }
        </Col>
    )
}

export default Notification

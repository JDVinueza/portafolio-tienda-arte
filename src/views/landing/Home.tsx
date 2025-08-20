import React from "react"
import { HomeProps, TabsMenu } from "../landing/IHome"
import { Grid, Box, Flex, Tabs, Card, Heading, Stack } from "@chakra-ui/react"

export const Home: React.FC<HomeProps> = () => {
    return (
        <div>
            <Flex minH="dvh">
                <Tabs.Root orientation="vertical" fitted defaultValue="Introducción" width="full">
                    <Tabs.List>
                        {TabsMenu.map(({ title, icon: Icon }, index) => (
                            <Tabs.Trigger key={index} value={title}>
                                <Icon size={24} />
                                {title}
                            </Tabs.Trigger>
                        ))}
                    </Tabs.List>
                    <Box pos="relative" minH="200px" margin={'20px 20px'} width="full">
                        {TabsMenu.map(({ title, cardTitle, content: Content, icon: Icon }, index) => (
                            <Tabs.Content
                                key={index}
                                value={title}
                                position="absolute"
                                inset="0"
                                _open={{
                                    animationName: "fade-in, scale-in",
                                    animationDuration: "300ms",
                                }}
                                _closed={{
                                    animationName: "fade-out, scale-out",
                                    animationDuration: "120ms",
                                }}
                            >
                                <Card.Root height={'93vh'} overflow={'auto'} size="lg">
                                    <Card.Header>
                                        <Heading size="md">{cardTitle}</Heading>
                                    </Card.Header>
                                    <Card.Body color="fg.muted">
                                        <Content />
                                    </Card.Body>
                                </Card.Root>
                            </Tabs.Content>
                        ))}
                    </Box>
                </Tabs.Root>
            </Flex>
        </div>
    )
}
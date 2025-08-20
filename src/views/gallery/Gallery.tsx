import React from "react"
import { Tabs, Image, Card, Text, Grid } from "@chakra-ui/react"
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu"

export const Gallery: React.FC = () => {
    return (
        <div>
            <Tabs.Root variant={'enclosed'} fitted lazyMount unmountOnExit defaultValue="1">
                <Tabs.List>
                    <Tabs.Trigger value="1">
                        <LuUser />
                        Serie 1
                    </Tabs.Trigger>
                    <Tabs.Trigger value="2">
                        <LuFolder />
                        Serie 2
                    </Tabs.Trigger>
                    <Tabs.Trigger value="3">
                        <LuSquareCheck />
                        Serie 3
                    </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="1">
                    <Grid templateColumns="repeat(3, 1fr)" gap="4">
                        {[1, 2, 3, 4, 5, 6].map((idx) => (
                            <Card.Root key={idx} variant={'elevated'} maxW="sm" overflow="hidden">
                                <Image
                                    src="https://images.unsplash.com/flagged/photo-1572491259205-506c425b45c3"
                                />
                                <Card.Body gap="2">
                                    <Card.Title>Living room Sofa</Card.Title>
                                    <Card.Description>
                                        This sofa is perfect for modern tropical spaces, baroque inspired
                                        spaces.
                                    </Card.Description>
                                    <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
                                        $450
                                    </Text>
                                </Card.Body>
                                <Card.Footer gap="2">
                                </Card.Footer>
                            </Card.Root>
                        ))}

                    </Grid>

                </Tabs.Content>
                <Tabs.Content value="2">Manage your projects</Tabs.Content>
                <Tabs.Content value="3">
                    Manage your tasks for freelancers
                </Tabs.Content>
            </Tabs.Root>
        </div>
    )
}
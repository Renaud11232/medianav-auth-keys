import { ActionIcon, Affix, Alert, Box, Code, Grid, Kbd, Text, TextInput, Title, useMantineColorScheme } from "@mantine/core";
import { useMask } from "@mantine/hooks";
import { IconMoonStars, IconSun } from "@tabler/icons-react";
import { useMemo } from "react";

export default function Content() {
    const {colorScheme, toggleColorScheme} = useMantineColorScheme();
    const {ref, rawValue} = useMask({
        mask: "a999",
        transform: (char) => char.toLocaleUpperCase(),
        slotChar: null
    });
    const key = useMemo(() => {
        if (!/^(?:A[1-9]\d{2}|[B-Z]\d{3})$/.test(rawValue)) {
            return null;
        }
        const x = rawValue.charCodeAt(1) + rawValue.charCodeAt(0) * 10 - 698;
        const y = rawValue.charCodeAt(3) + rawValue.charCodeAt(2) * 10 + x - 528;
        const z = (y * 7) % 100;
        const intCode = Math.floor(z / 10) + (z % 10) * 10 + ((259 % x) % 100) * 100;
        return intCode.toString().padStart(4, "0");
    }, [rawValue]);
    return (
        <>
            <Box bg={colorScheme === "dark" ? "gray" : "lightgray"} p="4rem 2rem" mb="xl">
                <Title order={1} fw={300} size="3.5rem">MediaNav Key Generator</Title>
                <Text fw={300} size="1.25rem">A simple tool to compute codes to unlock your Dacia / Renault head unit.</Text>
            </Box>
            <Alert mb="xl" variant="light" color="blue" title={<>The pre-code must be composed of a letter followed by 3 numbers (example : <Code>A123</Code>)</>}>
                <Text>On a MediaNav or MediaNav Evolution, the pre-code is the last 4 characters of the serial number of the unit.</Text>
                <Text fs="italic">The code generator does not work for pre-codes starting with <Code>A0</Code>.</Text>
            </Alert>
            <Grid mb="xl">
                <Grid.Col span={{base: 12, xs: 8, sm: 6, md: 4}} offset={{base: 0, xs: 2, sm: 3, md: 4}}>
                    <TextInput label="Your pre-code"
                               placeholder="A123"
                               ref={ref} />
                </Grid.Col>
            </Grid>
            {key ? (
                <Box mb="xl">
                    <Text size="xl" ta="center">Your key is</Text>
                    <Text size="xl" ta="center">
                        <Kbd size="xl">{key[0]}</Kbd> <Kbd size="xl">{key[1]}</Kbd> <Kbd size="xl">{key[2]}</Kbd> <Kbd size="xl">{key[3]}</Kbd>
                    </Text>
                </Box>
            ) : (
                <Alert mb="xl" variant="light" color="yellow">
                    <Text>Please enter a valid pre-code to compute your authentication key.</Text>
                </Alert>
            )}
            <Affix position={{bottom: "1rem", right: "1rem"}}>
                <ActionIcon onClick={toggleColorScheme}
                            variant="light"
                            radius="xl"
                            color="gray"
                            size="xl">
                    {colorScheme === "dark" ? <IconSun/> : <IconMoonStars/>}
                </ActionIcon>
            </Affix>
        </>
    )
}
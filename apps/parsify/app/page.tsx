"use client";

import classes from "./page.module.css";

import { useOnMenuClicked } from "@/lib/hooks/useOnMenuClicked";
import {
	ActionIcon,
	AppShell,
	Container,
	MantineTransition,
	NavLink,
	Stack,
	Transition,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { createId } from "@paralleldrive/cuid2";
import { IconLayoutSidebar } from "@tabler/icons-react";
import { useState } from "react";
import TextEditor from "../components/TextEditor";

const transition: MantineTransition = {
	in: { transform: "translateX(-6.5rem)" },
	out: { transform: "translateX(0)" },
	transitionProperty: "transform",
};

export default function Home() {
	const [isSidebarOpen, { toggle: toggleSidebar }] = useDisclosure(true);

	const [files, setFiles] = useState<string[]>(["a", "b"]);
	const [currentFile, setCurrentFile] = useState<string>();

	useOnMenuClicked((menuId) => {
		switch (menuId) {
			case "new-file":
				setFiles((previous) => [...previous, createId()]);
				break;

			default:
				break;
		}
	});

	return (
		<AppShell
			header={{
				height: 28,
			}}
			navbar={{
				width: 250,
				breakpoint: "xs",
				collapsed: { desktop: isSidebarOpen, mobile: true },
			}}
			layout="alt"
		>
			<AppShell.Header
				data-tauri-drag-region
				className={classes.header}
				withBorder={false}
			>
				<Transition
					mounted={!isSidebarOpen}
					transition={transition}
					duration={200}
					timingFunction="ease"
					keepMounted
				>
					{(styles) => (
						<ActionIcon
							style={styles}
							className={classes.sidebarIcon}
							size="sm"
							variant="subtle"
							color="gray"
							onClick={toggleSidebar}
						>
							<IconLayoutSidebar size={20} />
						</ActionIcon>
					)}
				</Transition>
			</AppShell.Header>

			<AppShell.Navbar zIndex={1}>
				<Stack gap="xs">
					<Container data-tauri-drag-region h={28} className={classes.navbar} />
					{files.map((file) => (
						<NavLink
							component="button"
							key={file}
							active={file === currentFile}
							label={file}
							description="Last edited 2 hours ago"
							onClick={() => setCurrentFile(file)}
						/>
					))}
				</Stack>
			</AppShell.Navbar>

			<AppShell.Main>
				<TextEditor
					path={currentFile}
				/>
			</AppShell.Main>
		</AppShell>
	);
}

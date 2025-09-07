import ArrowDownwardRounded from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRounded from "@mui/icons-material/ArrowUpwardRounded";
import DeleteRounded from "@mui/icons-material/DeleteRounded";
import ExpandLessRounded from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState, type ReactElement } from "react";

export function PluginListItem(
    {
        item,
        label,
        items,
        index,
        actionButton,
        buttons,
        moveItem,
        removeItem,
        labelProps
    }: {
        item: object,
        label: string,
        items: object[],
        index: number,
        actionButton?: ReactElement,
        buttons?: ReactElement[],
        moveItem(item: object, shift: number): void,
        removeItem(item: object): void,
        labelProps?: object
    }
) {
    const [open, setOpen] = useState(false);
    function toggleOpen() {
        setOpen(!open);
    };

    function atTop(): boolean {
        return index === 0;
    }

    function atBottom(): boolean {
        return index === items.length - 1;
    }

    function moveItemUp(item: object) {
        moveItem(item, -1);
    }

    function moveItemDown(item: object) {
        moveItem(item, 1);
    }

    return <ListItem divider>
        <Stack width="100%">
            <Stack direction="row">
                {/* TODO: Figure out how to keep the button size when the
                text stretches over multiple row. */}
                {actionButton}
                <Typography noWrap={!open} sx={{ flexGrow: 1, paddingTop: 1 }} color="textPrimary" {...labelProps}>
                    {label}
                </Typography>
                <IconButton title="More..." onClick={toggleOpen} >
                    {open ? <ExpandLessRounded /> : <ExpandMoreRounded />}
                </IconButton>
            </Stack>
            <Collapse in={open}>
                <IconButton title="Move up" disabled={atTop()} onClick={() => moveItemUp(item)}>
                    <ArrowUpwardRounded />
                </IconButton>
                <IconButton title="Move down" disabled={atBottom()} onClick={() => moveItemDown(item)}>
                    <ArrowDownwardRounded />
                </IconButton>
                {buttons}
                <IconButton title="Remove" color="warning" onClick={() => removeItem(item)}>
                    <DeleteRounded />
                </IconButton>
            </Collapse>
        </Stack>
    </ListItem>;
}

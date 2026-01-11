import { Box, Popover } from "@mui/material";
import { AppMUIDivider } from "./AppMUIDivider";
import type { AppMUIPopoverProps } from "./type";
import React from "react";
import { specialMUIButtonColor } from "./style";
import { AppMUIListItemTextWithIcon } from "./AppMUIListItemTextWithIcon";
import { AppMUIListItemButtonWithIcon } from "./AppMUIListItemButtonWithIcon";

export const AppMUIPopover = React.memo(
    ({
      anchorEl,
      onCloseFn = () => {},
      onClickFn = () => {},
      horizontalPosition = "center",
      anchorOrigin = { vertical: "bottom", horizontal: horizontalPosition },
      transferOrigin = { vertical: "top", horizontal: horizontalPosition },
      popoverHeaderList,
      popoverFooterList,
      textList,
      buttonList,
    }: AppMUIPopoverProps) => {
      return (
        <Popover
          disableEnforceFocus
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClick={onClickFn}
          onClose={onCloseFn}
          anchorOrigin={anchorOrigin}
          transformOrigin={transferOrigin}
          disableScrollLock={true}
          sx={{ marginTop: "15px" }}
          PaperProps={{
            sx: {
              ...specialMUIButtonColor,
              paddingY: "0.6rem",
            },
          }}
        >
          <Box sx={{ backgroundColor: "transparent" }}>
            {popoverHeaderList && (
              <Box>
                {popoverHeaderList.topBorder && <AppMUIDivider />}
                <AppMUIListItemTextWithIcon textDataList={popoverHeaderList.content} />
                {popoverHeaderList.botumBorder && <AppMUIDivider />}
              </Box>
            )}
  
            {textList && (
              <Box>
                {textList.topBorder && <AppMUIDivider />}
                <AppMUIListItemTextWithIcon textDataList={textList.content} />
                {textList.botumBorder && <AppMUIDivider />}
              </Box>
            )}
  
            {buttonList && (
              <Box>
                {buttonList.topBorder && <AppMUIDivider />}
                <AppMUIListItemButtonWithIcon buttonList={buttonList.content} />
                {buttonList.botumBorder && <AppMUIDivider />}
              </Box>
            )}
  
            {popoverFooterList && (
              <Box>
                {popoverFooterList.topBorder && <AppMUIDivider />}
                <AppMUIListItemTextWithIcon textDataList={popoverFooterList.content} />
                {popoverFooterList.botumBorder && <AppMUIDivider />}
              </Box>
            )}
          </Box>
        </Popover>
      );
    }
  );
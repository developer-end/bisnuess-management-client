


export interface AppMUIIconButtonProps {
  icon: React.ReactNode;
  clickFun?: () => void;
  eleRef?: React.Ref<any>;
}

interface TextListItem {
  text?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export interface ButtonListItem {
  text?: string;
  path: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export interface AppMUIListItemTextWithIconProps {
  textDataList?: TextListItem[];
}

export interface AppMUIListItemButtonWithIconProps {
  buttonList?: ButtonListItem[];
}

export interface PopoverSection<T> {
  topBorder?: boolean;
  botumBorder?: boolean;
  content?: T[];
}

export interface AppMUIPopoverProps {
  anchorEl: HTMLElement | null;
  onCloseFn?: () => void;
  onClickFn?: () => void;
  horizontalPosition?: "center" | "left" | "right";
  anchorOrigin?: any;
  transferOrigin?: any;
  popoverHeaderList?: PopoverSection<TextListItem>;
  popoverFooterList?: PopoverSection<TextListItem>;
  textList?: PopoverSection<TextListItem>;
  buttonList?: PopoverSection<ButtonListItem>;
}

export interface SplitButtonOption {
  key: string;
  value: string | number;
  startIcon?: React.ReactNode;
  onClickFn: (value: string | number) => void;
}

export interface AppMUISplitButtonProps {
  options: SplitButtonOption[];
  selectedValue?: string | number;
}






declare module "react-headroom" {
  import { ReactNode } from "react";

  interface HeadroomProps {
    children: ReactNode;
    style?: React.CSSProperties;
    pinStart?: number;
    disableInlineStyles?: boolean;
    className?: string;
    wrapperStyle?: React.CSSProperties;
    onPin?: () => void;
    onUnpin?: () => void;
    onUnfix?: () => void;
    parent?: () => HTMLElement;
    disable?: boolean;
    upTolerance?: number;
    downTolerance?: number;
    offset?: number;
  }

  export default function Headroom(props: HeadroomProps): JSX.Element;
}

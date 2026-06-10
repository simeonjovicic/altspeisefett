import { ImageIcon } from "@/components/icons";

type Props = {
  label: string;
  tag?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function ImageSlot({ label, tag = "Bild folgt", className, style }: Props) {
  return (
    <div className={`image-slot${className ? ` ${className}` : ""}`} style={style}>
      <div className="image-slot-inner">
        <span className="image-slot-ico">
          <ImageIcon />
        </span>
        <span className="image-slot-tag">{tag}</span>
        <span className="image-slot-label">{label}</span>
      </div>
    </div>
  );
}

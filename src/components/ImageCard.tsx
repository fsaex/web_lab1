import { ImageRecord } from '../lib/model';

type Props = {
  image: ImageRecord;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ImageCard({ image, onEdit, onDelete }: Props) {
  return (
    <article className="card">
      <svg className="preview" 
        viewBox={`0 0 ${image.width} 
        ${image.height}`} 
        role="img" 
        aria-label={image.text}
      >
        <rect width={image.width} height={image.height} fill={image.background} />
        <text x="50%" y="50%" 
          textAnchor="middle" dominantBaseline="middle"
          fill={image.color} 
          fontSize={Math.min(24, image.width / Math.max(1, image.text.length) * 1.5)}>
            {image.text}
        </text>
      </svg>
      <h2>{image.text}</h2>
      <p>{image.width} × {image.height}</p>
      <div className="actions">
        <button onClick={onEdit}>Изменить</button>
        <button onClick={onDelete}>Удалить</button>
      </div>
    </article>
  );
}

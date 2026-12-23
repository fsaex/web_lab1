import { FormEvent, useState } from 'react';
import { emptyImage, ImageInput } from '../lib/model';

type Props = {
  initial?: ImageInput;
  onSave: (data: ImageInput) => void;
};

export default function ImageForm({ initial = emptyImage, onSave }: Props) {
  const [text, setText] = useState(initial.text);
  const [width, setWidth] = useState(String(initial.width));
  const [height, setHeight] = useState(String(initial.height));
  const [background, setBackground] = useState(initial.background);
  const [color, setColor] = useState(initial.color);
  const [textError, setTextError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) {
      setTextError('Введите текст для изображения');
      return;
    }
    onSave({ text: text.trim(), width: Number(width), height: Number(height), background, color });
  }

  return (
    <form onSubmit={submit}>
      <label>Текст<input value={text} onChange={event => {
        setText(event.target.value);
        setTextError('');
      }} required maxLength={60} aria-invalid={Boolean(textError)} aria-describedby={textError ? 'image-text-error' : undefined} /></label>
      {textError && <p id="image-text-error" role="alert">{textError}</p>}
      <label>Ширина<input type="number" min={50} max={1000} step={1} required value={width} onChange={e => setWidth(e.target.value)} /></label>
      <label>Высота<input type="number" min={50} max={1000} step={1} required value={height} onChange={e => setHeight(e.target.value)} /></label>
      <label>Цвет фона<input type="color" value={background} onChange={e => setBackground(e.target.value)} /></label>
      <label>Цвет текста<input type="color" value={color} onChange={e => setColor(e.target.value)} /></label>
      <button>Сохранить</button>
    </form>
  );
}

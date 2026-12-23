import { useRef, useState } from 'react';
import { ImageInput, ImageRecord } from './lib/model';
import { presets } from './lib/presets';
import ImageCard from './components/ImageCard';
import ImageForm from './components/ImageForm';

export default function App() {
  const [images, setImages] = useState(presets.slice(0, 6));
  const [editing, setEditing] = useState<ImageRecord | null | undefined>(undefined);
  const nextId = useRef(presets.length + 1);

  function save(data: ImageInput) {
    if (editing) {
      setImages(items => items.map(item => item.id === editing.id ? { ...data, id: item.id } : item));
    } else {
      const image = { ...data, id: String(nextId.current++) };
      setImages(items => [...items, image]);
    }
    setEditing(undefined);
  }

  return (
    <main>
      <h1>Dynamic Images</h1>
      <button onClick={() => { setEditing(null); }}>Добавить изображение</button>
      {editing !== undefined && (
        <section>
          <h2>{editing ? 'Изменение' : 'Создание'}</h2>
          <ImageForm key={editing?.id ?? 'new'} initial={editing ?? undefined} onSave={save} />
          <button onClick={() => setEditing(undefined)}>Отмена</button>
        </section>
      )}
      {images.length === 0 && <p>Изображений пока нет.</p>}
      <div className="grid">
        {images.map(image => (
          <ImageCard key={image.id} image={image}
            onEdit={() => { setEditing(image); }}
            onDelete={() => {
              setImages(items => items.filter(item => item.id !== image.id));
              if (editing?.id === image.id) setEditing(undefined);
            }} />
        ))}
      </div>
    </main>
  );
}

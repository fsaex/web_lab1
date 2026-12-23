export type ImageInput = {
  text: string;
  width: number;
  height: number;
  background: string;
  color: string;
};

export type ImageRecord = ImageInput & { id: string };

export const emptyImage: ImageInput = {
  text: '', 
  width: 300, 
  height: 180,
  background: '#28536b',
  color: '#ffffff'
};

export interface GalleryPhoto {
  id: string;
  title: string;
  kind: 'photo' | 'poster';
  takenOn: string;
  imageUrl: string;
}

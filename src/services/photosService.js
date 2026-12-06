import api, { isMock, mock } from '../api/client'

// 'chefs' is already in the live list for hybrid mode
export const photosService = {
  mine: () => isMock('chefs') ? mock({ photo_url: null, gallery: [] }) : api.get('/chefs/me/photos'),
  save: (body) => isMock('chefs') ? mock(body) : api.put('/chefs/me/photos', body),
  forChef: (id) => isMock('chefs') ? mock({ photo_url: null, gallery: [] }) : api.get(`/chefs/${id}/photos`),
  upload: (file) => {
    if (isMock('chefs')) return mock({ url: URL.createObjectURL(file) })
    const fd = new FormData()
    fd.append('file', file)   // the browser sets the multipart header itself
    return api.post('/chefs/me/photos/upload', fd, { timeout: 60000 })
  },
}

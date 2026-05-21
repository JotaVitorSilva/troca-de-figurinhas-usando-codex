export const initialStickers = [
  { id: 1, code: 'BRA-01', name: 'Goleiro Lendario', category: 'Brasil', status: 'owned', quantity: 2 },
  { id: 2, code: 'BRA-02', name: 'Atacante Veloz', category: 'Brasil', status: 'owned', quantity: 1 },
  { id: 3, code: 'ARG-07', name: 'Camisa 10', category: 'Argentina', status: 'wanted', quantity: 0 },
  { id: 4, code: 'FRA-11', name: 'Finalista', category: 'Franca', status: 'owned', quantity: 3 },
  { id: 5, code: 'JPN-04', name: 'Capitao', category: 'Japao', status: 'wanted', quantity: 0 },
  { id: 6, code: 'GER-09', name: 'Artilheiro', category: 'Alemanha', status: 'owned', quantity: 1 },
]

export const traders = [
  {
    id: 1,
    name: 'Ana Clara',
    classGroup: '3A Info',
    gives: ['ARG-07', 'JPN-04'],
    wants: ['BRA-01', 'FRA-11'],
    score: 92,
  },
  {
    id: 2,
    name: 'Bruno Lima',
    classGroup: '3B DS',
    gives: ['JPN-04', 'ESP-03'],
    wants: ['GER-09', 'BRA-02'],
    score: 78,
  },
  {
    id: 3,
    name: 'Carla Souza',
    classGroup: '2A Info',
    gives: ['ARG-07', 'ITA-05'],
    wants: ['BRA-01'],
    score: 70,
  },
]

export const tradeRequests = [
  {
    id: 1,
    user: 'Ana Clara',
    offered: 'ARG-07',
    requested: 'BRA-01',
    status: 'Pendente',
  },
  {
    id: 2,
    user: 'Bruno Lima',
    offered: 'JPN-04',
    requested: 'GER-09',
    status: 'Aceita',
  },
]

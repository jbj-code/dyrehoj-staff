// Starting task list. The owner can change it in the app under Team.
import type { Task } from './types'
const t = (id: string, en: string, da: string): Task => ({ id, name: { en, da }, active: true })
export const seedTasks: Task[] = [
  t('pruning', 'Pruning', 'Beskæring'), t('tying', 'Tying up vines', 'Opbinding'), t('canopy', 'Leaf and shoot work', 'Løvarbejde'),
  t('mowing', 'Mowing and weeding', 'Græsslåning og lugning'), t('planting', 'Planting', 'Plantning'), t('harvest', 'Harvest', 'Høst'),
  t('winery', 'Winery work', 'Arbejde i vineriet'), t('bottling', 'Bottling and labelling', 'Aftapning og etikettering'),
  t('shop', 'Shop', 'Butik'), t('winebar', 'Wine bar', 'Vinbar'), t('tours', 'Tours and tastings', 'Rundvisning og smagning'),
  t('cleaning', 'Cleaning', 'Rengøring'), t('maintenance', 'Repairs and maintenance', 'Reparation og vedligehold'), t('office', 'Office work', 'Kontorarbejde'),
]

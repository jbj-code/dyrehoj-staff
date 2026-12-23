export type Lang = 'en' | 'da'
export type Text = Record<Lang, string>
export type Role = 'manager' | 'staff'
export interface User { id: string; name: string; role: Role; job: string; active: boolean }
/** date is YYYY-MM-DD, start/end are HH:MM (local time) */
export interface Shift { id: string; userId: string; date: string; start: string; end: string; area: string }
/** A kind of work from the owner's list. Inactive tasks stay in old reports but can't be picked any more. */
export interface Task { id: string; name: Text; active: boolean }
export interface TaskTime { taskId: string; minutes: number }
/** The minutes in `tasks` add up to the working time (without the break). It is empty while clocked in and on hours from before tasks existed.
 * start/end are ISO timestamps. end === null means "clocked in right now" */
export interface Entry { id: string; userId: string; start: string; end: string | null; breakMin: number; note: string; status: 'pending' | 'approved'; tasks: TaskTime[] }
export type Kind = 'white' | 'sparkling' | 'rose'
export type Pairing = 'shellfish' | 'fish' | 'cheese' | 'meat' | 'green' | 'spicy' | 'aperitif'
export interface Wine {
  id: string; name: string; kind: Kind; price: number; glass: string; grape: string; say: string
  dryness: 'dry' | 'offdry' | 'unknown'; pairings: Pairing[]
  pitch: Text; taste: Text; food: Text; serve: Text; grapeStory: Text; ownerNote: Text
  /** true once the owner has read the write-up and approved it */
  checked: boolean
}
export interface Data { users: User[]; shifts: Shift[]; entries: Entry[]; wines: Wine[]; tasks: Task[] }

import { toyService } from '../../services/toy.service';

export const SET_TOYS = 'SET_TOYS';
export const ADD_TOY = 'ADD_TOY';
export const UPDATE_TOY = 'UPDATE_TOY';
export const REMOVE_TOY = 'REMOVE_TOY';
export const SET_FILTER = 'SET_FILTER';
export const UNDO_CHANGES = 'UNDO_CHANGES';
export const SET_IS_LOADING = 'SET_IS_LOADING';

const initialState = {
   toys: [],
   filterBy: toyService.getDefaultFilter(),
   prevToys: [],
   isLoading: true,
};

export function toyReducer(state = initialState, cmd) {
   switch (cmd.type) {
      case SET_TOYS:
         return { ...state, toys: cmd.toys };
      case ADD_TOY:
         return { ...state, toys: [...state.toys, cmd.toy] };
      case UPDATE_TOY:
         return { ...state, toys: state.toys.map((toy) => (toy._id === cmd.toy._id ? cmd.toy : toy)) };
      case REMOVE_TOY:
         return { ...state, toys: state.toys.filter((toy) => toy._id !== cmd.toyId), prevToys: state.toys };
      case SET_FILTER:
         return { ...state, filterBy: cmd.filterBy };
      case UNDO_CHANGES:
         return { ...state, toys: [...state.prevToys], prevToys: [] };
      case SET_IS_LOADING:
         return { ...state, isLoading: cmd.isLoading };
      default:
         return state;
   }
}

import { toyService } from '../../services/toy.service';
import { REMOVE_TOY, SET_FILTER, SET_TOYS, UNDO_CHANGES } from '../reducers/toy.reducer';
import { store } from '../store';

export async function loadToys() {
   const filterBy = store.getState().toyModule.filterBy;
   try {
      const toys = await toyService.query(filterBy);
      store.dispatch({ type: SET_TOYS, toys });
      return toys;
   } catch (error) {
      console.error('toy actions -> Cannot load toys: ', error);
      throw error;
   }
}

export async function removeToy(toyId) {
   try {
      await toyService.remove(toyId);
      store.dispatch({ type: REMOVE_TOY, toyId });
   } catch (error) {
      console.error('toy actions -> Cannot remove toy: ', error);
      throw error;
   }
}

export async function removeToyOptimistic(toyId) {
   try {
      store.dispatch({ type: REMOVE_TOY, toyId });
      await toyService.remove(toyId);
   } catch (error) {
      store.dispatch({ type: UNDO_CHANGES });
      console.error('toy actions -> Cannot remove toy: ', error);
      throw error;
   }
}

export async function saveToy(toy) {
   const type = toy._id ? 'UPDATE_TOY' : 'ADD_TOY';
   try {
      const newToy = await toyService.save(toy);
      store.dispatch({ type: type, toy: newToy });
      return newToy;
   } catch (error) {
      console.error('toy actions -> Cannot save toy: ', error);
      throw error;
   }
}

export function setFilter(filterBy) {
   store.dispatch({ type: SET_FILTER, filterBy });
}

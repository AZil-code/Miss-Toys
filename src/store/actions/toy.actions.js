import { toyService } from '../../services/toy.service';

export async function loadToys() {
   // get filter by
   try {
      const toys = await toyService.query();
      // store dispatch
      return toys;
   } catch (error) {
      console.error('toy actions -> Cannot load toys: ', error);
      // show error msg?
      throw error;
   }
}

export async function removeToy(toyId) {
   try {
      await toyService.remove(toyId);
      // store dispatch
   } catch (error) {
      console.error('toy actions -> Cannot remove toy: ', error);
      // show error msg?
      throw error;
   }
}

export async function removeToyOptimistic(toyId) {
   try {
      // store dispatch
      await toyService.remove(toyId);
   } catch (error) {
      // store dispatch - rollback
      console.error('toy actions -> Cannot remove toy: ', error);
      throw error;
   }
}

export async function saveToy(toy) {
   try {
      const newToy = await toyService.save(toy);
      // store dispatch
      return newToy;
   } catch (error) {
      console.error('toy actions -> Cannot save toy: ', error);
      throw error;
   }
}

// export function setFilter(filterBy) { }

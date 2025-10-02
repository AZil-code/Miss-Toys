import { storageService } from './async-storage.service.js';
import { utilService } from './util.service.js';

const TOY_KEY = 'toyDB';

export const labels = ['On wheels', 'Box game', 'Art', 'Baby', 'Doll', 'Puzzle', 'Outdoor', 'Battery Powered'];

//  {
//     _id: 't101',
//     name: 'Talking Doll',
//     price: 123,
//     labels: ['Doll', 'Battery Powered', 'Baby'],
//     createdAt: 1631031801011,
//     inStock: true,
// }

export const toyService = {
   query,
   get,
   remove,
   save,
   getDefaultToy,
   getFilterFromSearchParams,
};

_createToys();

async function query(filterBy = {}) {
   try {
      let toys = await storageService.query(TOY_KEY);
      if (filterBy.txt) {
         const regex = new RegExp(filterBy.txt, 'i');
         toys = toys.filter((toy) => regex.test(toy.name));
      }
      return toys;
   } catch (error) {
      console.error(error);
      throw error;
   }
}

async function get(toyId) {
   return await storageService.get(TOY_KEY, toyId);
}

async function remove(toyId) {
   return await storageService.remove(TOY_KEY, toyId);
}

async function save(toy) {
   return await (toy._id
      ? storageService.put(TOY_KEY, toy)
      : storageService.post(TOY_KEY, { ...toy, createdAt: Date.now() }));
}

function getDefaultFilter() {
   return {};
}

function getDefaultToy() {
   return {
      name: '',
      price: 0,
      labels: [],
      inStock: true,
   };
}

function getFilterFromSearchParams(searchParams) {
   const defaultFilter = getDefaultFilter();
   const filterBy = {};
   for (const key in defaultFilter) {
      filterBy[key] = searchParams.get(key) || '';
   }
   return filterBy;
}

async function _createToys() {
   let toys = utilService.loadFromStorage(TOY_KEY);
   if (!toys || !toys.length) {
      toys = [
         {
            _id: utilService.makeId(),
            name: 'Talking Doll',
            price: 123,
            labels: ['Doll', 'Battery Powered', 'Baby'],
            createdAt: Date.now(),
            inStock: true,
         },
      ];
      utilService.saveToStorage(TOY_KEY, toys);
   }
}

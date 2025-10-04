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
   getDefaultFilter,
   getFilterFromSearchParams,
   getDefaultSort,
};

_createToys();

async function query(filterBy = {}) {
   try {
      let toys = await storageService.query(TOY_KEY);
      if (filterBy.name) {
         const regex = new RegExp(filterBy.name, 'i');
         toys = toys.filter((toy) => regex.test(toy.name));
      }
      if (filterBy.maxPrice) toys = toys.filter((toy) => toy.price <= filterBy.maxPrice);
      if (filterBy.labels.length > 0)
         toys = toys.filter((toy) => filterBy.labels.every((label) => toy.labels.includes(label)));
      if (filterBy.inStock !== undefined) toys = toys.filter((toy) => toy.inStock === filterBy.inStock);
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
   return {
      name: '',
      // minPrice: 0,
      maxPrice: '',
      labels: [],
      inStock: undefined,
   };
}

function getDefaultToy() {
   return {
      name: '',
      price: 0,
      labels: [],
      inStock: true,
   };
}

function getDefaultSort() {
   return { field: 'createdAt', isDesc: true };
}

// Need to add support for arrays in seach pramams -> labels=Art&labels=Box%20game...
function getFilterFromSearchParams(searchParams) {
   const defaultFilter = getDefaultFilter();
   const filterBy = {};
   for (const key in defaultFilter) {
      const param = searchParams.get(key);
      if (['number', 'string'].includes(typeof defaultFilter[key])) filterBy[key] = param || '';
      else if (Array.isArray(defaultFilter[key])) filterBy[key] = param ? searchParams.getAll(key) : [];
      // inStock - boolean
      else if (defaultFilter[key] === undefined) {
         filterBy[key] = !param && param !== 'false' && param !== 'true' ? undefined : param === 'true' ? true : false;
      }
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

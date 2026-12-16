// 방에 놓이는 것들의 목록이에요. main.js가 위에서부터 차례대로 create(ctx)를 불러요.
// 새 물건을 더할 때는 src/furniture/ 에 파일을 만들고 여기에 한 줄 추가하면 돼요.
import * as windows from './world/windows.js';
import * as doors from './world/doors.js';
import * as fixtures from './world/fixtures.js';
import * as desk from './furniture/desk.js';
import * as chair from './furniture/chair.js';
import * as wardrobe from './furniture/wardrobe.js';
import * as bookshelf from './furniture/bookshelf.js';
import * as bed from './furniture/bed.js';
import * as deskLamp from './furniture/deskLamp.js';
import * as mirror from './furniture/mirror.js';
import * as self from './character/self.js';
import * as books from './furniture/books.js';
import * as laptop from './furniture/laptop.js';
import * as kitchen from './furniture/kitchen.js';
import * as climate from './furniture/climate.js';
import * as household from './furniture/household.js';
import * as dryingRack from './furniture/dryingRack.js';
import * as safety from './furniture/safety.js';
import * as outside from './outside/index.js';

export const PARTS = [windows, doors, fixtures, desk, chair, wardrobe, bookshelf, bed, deskLamp, mirror, books, laptop, kitchen, climate, household, dryingRack, safety, outside, self];

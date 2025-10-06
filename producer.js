const {Queue} = require('bullmq');
const connection = {host: 'localhost', port: 6379,"password": "password"}; // Redis connection options
const myQueue = new Queue('pic-queue', {connection});

async function addEvent(obj){  
    if(obj==null)
    await myQueue.add('generate-pic', {width: 1920, height: 1080, color: 'blue'});
    else
    await myQueue.add('generate-pic', obj);

}
for(let i=0;i<10;i++)
addEvent();
console.log('Job added to the queue');


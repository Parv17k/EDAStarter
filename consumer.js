const {Worker} = require('bullmq');
const connection = {host: 'localhost', port: 6379,"password": "password"}; // Redis connection options

const worker = new Worker(
    'pic-queue',
    async job => {
    console.log(job.data);
    await new Promise(resolve => setTimeout(resolve, 5000)); // Simulate a task taking 5 seconds
    console.log(`Processed job id ${job.id} of type ${job.name}`);
    return {result: 'done' };
    },
    { connection },
  );

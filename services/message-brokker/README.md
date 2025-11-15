# Message Broker (RabbitMQ) helpers

Place copies of `publisher.js`, `consumer.js`, and `connection.js` inside each service or import centrally.

Usage examples:

## Publishing
const { publishEvent } = require("../message-broker/publisher");
const events = require("../message-broker/events");

await publishEvent(events.ORDER_CREATED, { orderId: "ord123", ... });

## Consuming
const { startPaymentConsumer } = require("../message-broker/consumers/paymentConsumer");
startPaymentConsumer();

## Test mode
Set NODE_ENV=test to skip RabbitMQ (publishEvent and createConsumer do nothing).
For tests, either use the mock in `__mocks__` or `jest.mock()` your publisher module.

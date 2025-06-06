const failedOrders = [];

function addFailedOrder(order) {
  failedOrders.push(order);
}

function startRetryLoop() {
  setInterval(async () => {
    if (failedOrders.length === 0) return;

    const order = failedOrders[0];
    try {
      // pokušaj ponovo slanje (isti kod kao u webhook-u)
      // ako uspe, izbaci iz liste
      failedOrders.shift();
      console.log(`Retry poslat za order ${order.id}`);
    } catch {
      console.log(`Retry nije uspeo za order ${order.id}`);
    }
  }, 60000); // svakih 60 sekundi
}

module.exports = { addFailedOrder, startRetryLoop };

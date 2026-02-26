class ConsumerRegistry {
  constructor() {
    this.consumers = new Map();
  }

  add(consumer) {
    this.consumers.set(consumer.id, consumer);
  }

  remove(id) {
    const consumer = this.consumers.get(id);
    if (!consumer) return;

    consumer.close();
    this.consumers.delete(id);
  }
}

module.exports = ConsumerRegistry;

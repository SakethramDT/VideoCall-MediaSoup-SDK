class ProducerRegistry {
  constructor() {
    this.producers = new Map();
  }

  add(producer) {
    this.producers.set(producer.id, producer);
  }

  get(id) {
    return this.producers.get(id);
  }

  remove(id) {
    const producer = this.producers.get(id);
    if (!producer) return;

    producer.close();
    this.producers.delete(id);
  }
}

module.exports = ProducerRegistry;

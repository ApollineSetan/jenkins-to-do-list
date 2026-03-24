class TaskDto {
    constructor(id, name, statut) {
        this.id = id;
        this.name = name;
        this.statut = statut; // "todo", "in-progress", "done"
    }
}

module.exports = TaskDto;
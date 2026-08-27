package com.yogalife.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(
    name = "routine_steps",
    indexes = {
        @Index(name = "idx_step_routine", columnList = "routine_id"),
        @Index(name = "idx_step_asana", columnList = "asana_id")
    }
)
public class RoutineStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    private Integer stepOrder;

    @NotNull
    private Integer durationSeconds;

    private String stepNotes;

    @ManyToOne(optional = false)
    @JoinColumn(name = "asana_id", foreignKey = @ForeignKey(name = "fk_step_asana"))
    private Asana asana;

    @ManyToOne(optional = false)
    @JoinColumn(name = "routine_id", foreignKey = @ForeignKey(name = "fk_step_routine"))
    @JsonBackReference
    private YogaRoutine routine;

    public RoutineStep() {}

    public RoutineStep(Integer stepOrder, Integer durationSeconds, String stepNotes, Asana asana) {
        this.stepOrder = stepOrder;
        this.durationSeconds = durationSeconds;
        this.stepNotes = stepNotes;
        this.asana = asana;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Integer getStepOrder() { return stepOrder; }
    public void setStepOrder(Integer stepOrder) { this.stepOrder = stepOrder; }

    public Integer getDurationSeconds() { return durationSeconds; }
    public void setDurationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; }

    public String getStepNotes() { return stepNotes; }
    public void setStepNotes(String stepNotes) { this.stepNotes = stepNotes; }

    public Asana getAsana() { return asana; }
    public void setAsana(Asana asana) { this.asana = asana; }

    public YogaRoutine getRoutine() { return routine; }
    public void setRoutine(YogaRoutine routine) { this.routine = routine; }
}

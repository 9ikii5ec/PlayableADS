using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.Events;

public class Player : Entity
{
    [Header("Movement")]
    public float Speed = 3f;

    [Header("Interaction")]
    [Tooltip("Радиус проверки взаимодействия при остановке")]
    public float InteractionRadius = 1.5f;
    [SerializeField] UnityEvent OnEndInteraction;

    [SerializeField] MainUI mainUI;

    [Header("Animation")]
    [SerializeField] private Animator animator;
    private const string PlayerRun = "Run";
    private const string PlayerDie = "Die";
    private const string PlayerAttack = "Attack";

    private List<Vector3> pathPoints;
    private int currentPointIndex;
    private bool isMoving;
    public bool canInteraction = true;

    private void Update()
    {
        if (!isMoving || pathPoints == null || pathPoints.Count == 0)
            return;

        if (!canInteraction) return;

        if (currentPointIndex >= pathPoints.Count)
        {
            StopMoving();
            return;
        }

        Vector3 target = pathPoints[currentPointIndex];
        transform.position = Vector3.MoveTowards(transform.position, target, Speed * Time.deltaTime);

        if (Vector3.Distance(transform.position, target) < 0.01f)
        {
            transform.position = target;

            int penultimateIndex = pathPoints.Count - 2;
            if (currentPointIndex >= penultimateIndex)
            {
                StopMoving();
                return;
            }

            currentPointIndex++;
        }
    }

    public void MoveAlongPath(List<Vector3> points)
    {
        if (points == null || points.Count < 3)
            return;

        pathPoints = points;
        currentPointIndex = 1;
        isMoving = true;

        animator.SetBool(PlayerRun, true);
    }

    public void StopMoving()
    {
        isMoving = false;
        pathPoints = null;
        currentPointIndex = 0;

        animator.SetBool(PlayerRun, false);

        CheckInteraction();
    }

    private void CheckInteraction()
    {
        Collider[] hits = Physics.OverlapSphere(transform.position, InteractionRadius);

        foreach (var hit in hits)
        {
            if (hit.gameObject == gameObject)
                continue;

            if (hit.TryGetComponent<Chest>(out var _chest))
            {
                animator.SetBool(PlayerRun, false);
                animator.SetTrigger(PlayerAttack);

                int _beforeHP = _chest.HP;
                _chest.ChangeHP(0);
                ChangeHP(HP + _beforeHP);

                _chest.VFXAnimate("Sparks");
                _chest.PlayAnim();
                _chest.interestObj.enabled = false;

                _chest.PlaySound("403005__inspectorj__ui-confirmation-alert-a4");
                PlaySound("Kick 1");
                PlaySound("Male Yelling Victorious Yes 1");

                return;
            }

            if (hit.TryGetComponent<Enemy>(out var _enemy))
            {
                if (CheckStat(_enemy))
                {
                    animator.SetBool(PlayerRun, false);
                    animator.SetTrigger(PlayerAttack);

                    _enemy.PlayAnim("Die");
                    int _beforeHP = _enemy.HP;
                    _enemy.ChangeHP(_enemy.HP - HP);
                    ChangeHP(HP + _beforeHP);
                    _enemy.VFXAnimate("Electricity");
                    _enemy.interestObj.enabled = false;
                    PlaySound("Kick 1");
                    PlaySound("Electric_Hit_01");

                }
                else
                {
                    _enemy.VFXAnimate("Explosion");
                    ChangeHP(HP - _enemy.HP);
                    if (HP <= 0)
                    {
                        canInteraction = false;
                        animator.SetTrigger(PlayerDie);
                        mainUI.SetActive(true);
                        PlaySound("Hurt Male_death");
                        _enemy.PlaySound("Explosion_Debris_02");
                    }
                }

                return;
            }
        }
        OnEndInteraction?.Invoke();
    }

    private bool CheckStat(Entity _entity)
    {
        return HP >= _entity.HP;
    }

    public bool IsMoving => isMoving;

    public int CurrentPointIndex => currentPointIndex;
}

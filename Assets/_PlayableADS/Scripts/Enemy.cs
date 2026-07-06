using Sirenix.OdinInspector;
using UnityEngine;

public class Enemy : Entity
{
    [SerializeField] private Animator animator;

    private const string Die = "Die";
    private const string Attack = "Attack";

    [Button]
    public void PlayAnim(string _AnimName)
    {
        animator.SetTrigger(_AnimName);
    }
}

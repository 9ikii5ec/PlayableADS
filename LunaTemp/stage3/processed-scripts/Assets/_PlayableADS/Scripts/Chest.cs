using Sirenix.OdinInspector;
using TMPro;
using UnityEngine;

public class Chest : Entity
{
    private Animator animator;
    private const string ChestOpen = "Open";

    private void Awake()
    {
        animator = GetComponent<Animator>();
    }

    [Button]
    public void PlayAnim()
    {
        animator.SetTrigger(ChestOpen);
    }
}

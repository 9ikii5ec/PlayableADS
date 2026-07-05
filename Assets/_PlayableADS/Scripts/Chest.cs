using Sirenix.OdinInspector;
using UnityEngine;

public class Chest : MonoBehaviour
{
    private Animator animator;
    private readonly string ChestOpen = "Open";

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

using System.Collections.Generic;
using UnityEngine;

public class FishAnimations : MonoBehaviour
{
    [SerializeField] private List<Animator> animators;
    [SerializeField] private List<string> animNames;

    private void Start()
    {
        int count = Mathf.Min(animators.Count, animNames.Count);

        for (int i = 0; i < count; i++)
        {
            if (animators[i] != null && !string.IsNullOrEmpty(animNames[i]))
            {
                animators[i].Play(animNames[i]);
            }
        }
    }
}

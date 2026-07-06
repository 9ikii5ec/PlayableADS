using System.Collections.Generic;
using TMPro;
using UnityEngine;

public class Entity : MonoBehaviour
{
    public int HP;
    public TextMeshPro HPText;
    public Animator VFX;
    public InterestObj interestObj;
    public AudioSource source;
    public List<AudioClip> clips;

    private void Awake()
    {
        ChangeHP(HP);
    }

    public void ChangeHP(int _HP)
    {
        HP = _HP;
        if (HP <= 0)
            HP = 0;
        HPText.text = HP.ToString();
    }

    public void VFXAnimate(string _animName)
    {
        VFX.SetTrigger(_animName);
    }

    public void PlaySound(string _soundName)
    {
        Debug.Log($"[Entity] PlaySound: {_soundName} on {gameObject.name}");
        foreach (AudioClip clip in clips)
        {
            if (_soundName == clip.name)
            {
                source.clip = clip;
                source.Play();
                return;
            }
        }
        Debug.LogWarning($"[Entity] Sound not found: {_soundName} on {gameObject.name}");
    }
}
using DG.Tweening;
using UnityEngine;
using UnityEngine.UI;

public class MainUI : MonoBehaviour
{
    [SerializeField] GameObject panel;
    [SerializeField] Button button;
    [SerializeField] AudioSource source;

    public void SetActive(bool _state)
    {
        panel.SetActive(_state);
        source.Play();
    }

    private void ButtonAnimation()
    {
        button.transform.DOPunchScale(Vector3.one * 0.15f, 0.3f, 10, 0.5f);
    }

    public void CTA()
    {
        Luna.Unity.Playable.InstallFullGame();
        source.Play();
    }
}

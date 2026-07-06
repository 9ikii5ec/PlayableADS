using Luna.Unity.FacebookInstantGames;
using UnityEngine;
using UnityEngine.InputSystem;

public class CtaObject : MonoBehaviour
{
    private void Update()
    {
        if (Camera.main == null || Mouse.current == null)
            return;

        Vector2 mousePos = Mouse.current.position.ReadValue();
        Ray ray = Camera.main.ScreenPointToRay(mousePos);
        bool hit = Physics.Raycast(ray, out RaycastHit hitInfo)
                   && hitInfo.collider.gameObject == gameObject;

        if (hit && Mouse.current.leftButton.wasPressedThisFrame)
        {
            Luna.Unity.Playable.InstallFullGame();
        }
    }
}

using Luna.Unity.FacebookInstantGames;
using UnityEngine;
using UnityEngine.InputSystem;

public class CtaObject : MonoBehaviour
{
    private void Update()
    {
        if (Camera.main == null)
            return;

        Vector2 pos;
        bool pressed;

        if (Touchscreen.current != null && Touchscreen.current.primaryTouch.phase.ReadValue() == UnityEngine.InputSystem.TouchPhase.Began)
        {
            pos = Touchscreen.current.primaryTouch.position.ReadValue();
            pressed = true;
        }
        else if (Mouse.current != null)
        {
            pos = Mouse.current.position.ReadValue();
            pressed = Mouse.current.leftButton.wasPressedThisFrame;
        }
        else
        {
            return;
        }

        Ray ray = Camera.main.ScreenPointToRay(pos);
        bool hit = Physics.Raycast(ray, out RaycastHit hitInfo)
                   && hitInfo.collider.gameObject == gameObject;

        if (hit && pressed)
        {
            Luna.Unity.Playable.InstallFullGame();
        }
    }
}

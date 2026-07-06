using Luna.Unity.FacebookInstantGames;
using UnityEngine;

public class CtaObject : MonoBehaviour
{
    private void Update()
    {
        if (Camera.main == null)
            return;

        if (!Input.GetMouseButtonDown(0))
            return;

        Vector2 pos = Input.mousePosition;
        Ray ray = Camera.main.ScreenPointToRay(pos);
        bool hit = Physics.Raycast(ray, out RaycastHit hitInfo)
                   && hitInfo.collider.gameObject == gameObject;

        if (hit)
        {
            Luna.Unity.Playable.InstallFullGame();
        }
    }
}

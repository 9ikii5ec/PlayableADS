using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Events;
using UnityEngine.InputSystem;

public class InterestObj : MonoBehaviour
{
    public static InterestObj Current;

    public UnityEvent<InterestObj> OnSelected;

    [Header("Waypoints")]
    [Tooltip("Промежуточные точки маршрута. Путь: Player → эти точки → Target")]
    public List<Transform> Waypoints = new List<Transform>();

    private BezierPathDrawer pathDrawer;
    private bool isHovered;

    private void Start()
    {
        pathDrawer = FindFirstObjectByType<BezierPathDrawer>();
    }

    private void Update()
    {
        if (Camera.main == null || Mouse.current == null)
            return;

        Vector2 mousePos = Mouse.current.position.ReadValue();
        Ray ray = Camera.main.ScreenPointToRay(mousePos);
        bool hit = Physics.Raycast(ray, out RaycastHit hitInfo)
                   && hitInfo.collider.gameObject == gameObject;

        if (hit && !isHovered)
        {
            isHovered = true;
            OnHoverEnter();
        }
        else if (!hit && isHovered)
        {
            isHovered = false;
            OnHoverExit();
        }
    }

    private void OnHoverEnter()
    {
        if (pathDrawer == null)
            return;

        Debug.Log($"[InterestObj] {gameObject.name} | waypoints={Waypoints.Count}");
        for (int i = 0; i < Waypoints.Count; i++)
            Debug.Log($"  wp {i}: {(Waypoints[i] != null ? Waypoints[i].name + " " + Waypoints[i].position : "NULL")}");

        Current = this;
        pathDrawer.ShowPath(pathDrawer.transform, transform, Waypoints);
        OnSelected?.Invoke(this);
    }

    private void OnHoverExit()
    {
        if (pathDrawer != null && pathDrawer.HasPath)
            pathDrawer.HidePath(true);
    }
}

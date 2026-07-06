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
    private Player player;
    private bool isHovered;
    private int lastRemovedIndex;

    private void Start()
    {
        pathDrawer = FindFirstObjectByType<BezierPathDrawer>();
        player = FindFirstObjectByType<Player>();
    }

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

        if (hit && !isHovered && player.canInteraction)
        {
            isHovered = true;
            OnHoverEnter();
        }
        else if ((!hit || !player.canInteraction) && isHovered)
        {
            isHovered = false;
            OnHoverExit();
        }

        if (hit && pressed)
        {
            OnClick();
        }

        if (player != null && player.IsMoving && pathDrawer != null && pathDrawer.HasPath)
        {
            RemovePassedPoints();
        }
    }

    private void RemovePassedPoints()
    {
        List<Vector3> points = pathDrawer.LastPathPoints;
        if (points == null || points.Count == 0)
            return;

        Vector3 playerPos = player.transform.position;

        while (lastRemovedIndex < points.Count - 1)
        {
            if (Vector3.Distance(playerPos, points[lastRemovedIndex]) < 0.5f)
            {
                pathDrawer.RemoveFirstPoint();
                lastRemovedIndex++;
            }
            else
            {
                break;
            }
        }
    }

    private void OnHoverEnter()
    {
        if (pathDrawer == null || !player.canInteraction)
            return;

        Debug.Log($"[InterestObj] HoverEnter: {gameObject.name}");
        Current = this;
        if (player != null && player.transform.parent != null)
            pathDrawer.StepsParent = player.transform.parent;
        pathDrawer.ShowPath(pathDrawer.transform, transform, Waypoints);
    }

    private void OnHoverExit()
    {
        if (pathDrawer != null && pathDrawer.HasPath && (player == null || !player.IsMoving))
            pathDrawer.HidePath(true);
    }

    private void OnClick()
    {
        if (player == null || pathDrawer == null || !pathDrawer.HasPath || !player.canInteraction)
        {
            Debug.Log($"[InterestObj] Click BLOCKED on {gameObject.name}: player={player != null}, pathDrawer={pathDrawer != null}, hasPath={pathDrawer?.HasPath}, canInteract={player?.canInteraction}");
            return;
        }

        if (player.IsMoving)
        {
            Debug.Log($"[InterestObj] Click BLOCKED on {gameObject.name}: player is moving");
            return;
        }

        List<Vector3> points = pathDrawer.LastPathPoints;
        if (points.Count < 2)
            return;

        Debug.Log($"[InterestObj] >>> OnClick: {gameObject.name}, points={points.Count}, Current={Current?.name}");
        OnSelected?.Invoke(this);

        lastRemovedIndex = 0;
        player.MoveAlongPath(points);
    }
}

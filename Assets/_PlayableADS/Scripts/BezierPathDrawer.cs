using System.Collections.Generic;
using UnityEngine;
using DG.Tweening;

public class BezierPathDrawer : MonoBehaviour
{
    [Header("Path Settings")]
    public GameObject PointPrefab;

    [Tooltip("Родитель для спавна шагов (если null — используется transform)")]
    public Transform StepsParent;

    [Tooltip("Расстояние между точками пути")]
    public float Spacing = 0.5f;

    [Header("Fade")]
    public float FadeInDuration = 0.15f;
    public float FadeOutDuration = 0.1f;
    public float CascadeDelay = 0.03f;

    public bool HasPath => spawnedPoints.Count > 0;

    public List<Vector3> LastPathPoints { get; private set; } = new List<Vector3>();

    private List<GameObject> spawnedPoints = new List<GameObject>();
    private Sequence currentSequence;

    public void ShowPath(Transform from, Transform to, List<Transform> waypoints = null)
    {
        HidePath(false);

        if (PointPrefab == null || from == null || to == null)
            return;

        List<Vector3> knots = new List<Vector3>();
        knots.Add(from.position);

        if (waypoints != null)
        {
            foreach (var wp in waypoints)
            {
                if (wp != null)
                    knots.Add(wp.position);
            }
        }

        knots.Add(to.position);

        if (knots.Count < 2)
            return;

        Vector3 playerPos = from.position;
        Vector3 targetPos = to.position;

        List<Vector3> filtered = new List<Vector3>();
        filtered.Add(knots[0]);

        Vector3 lastKept = knots[0];

        for (int i = 1; i < knots.Count - 1; i++)
        {
            float distDirect = Vector3.Distance(lastKept, targetPos);
            float distViaWP = Vector3.Distance(lastKept, knots[i]) + Vector3.Distance(knots[i], targetPos);

            if (distViaWP <= distDirect * 1.5f)
            {
                filtered.Add(knots[i]);
                lastKept = knots[i];
            }
        }

        filtered.Add(knots[knots.Count - 1]);
        knots = filtered;

        List<Vector3> points = new List<Vector3>();

        for (int i = 0; i < knots.Count - 1; i++)
        {
            Vector3 a = knots[i];
            Vector3 b = knots[i + 1];
            float length = Vector3.Distance(a, b);
            int count = Mathf.CeilToInt(length / Spacing);

            for (int j = 0; j < count; j++)
            {
                float t = (float)j / count;
                points.Add(Vector3.Lerp(a, b, t));
            }
        }

        points.Add(knots[knots.Count - 1]);

        LastPathPoints = new List<Vector3>(points);

        currentSequence = DOTween.Sequence();

        for (int i = 0; i < points.Count; i++)
        {
            Transform parent = StepsParent != null ? StepsParent : transform;
            GameObject obj = Instantiate(PointPrefab, points[i], Quaternion.identity, parent);
            obj.transform.localScale = Vector3.zero;
            spawnedPoints.Add(obj);

            float delay = i * CascadeDelay;
            currentSequence.Join(
                obj.transform.DOScale(Vector3.one, FadeInDuration).SetDelay(delay).SetEase(Ease.OutBack)
            );
        }
    }

    public void RemoveFirstPoint()
    {
        if (spawnedPoints.Count > 0)
        {
            if (spawnedPoints[0] != null)
                Destroy(spawnedPoints[0]);
            spawnedPoints.RemoveAt(0);
        }
    }

    public void HidePath(bool animated = true)
    {
        if (currentSequence != null && currentSequence.IsActive())
        {
            currentSequence.Kill();
            currentSequence = null;
        }

        if (!animated)
        {
            foreach (var obj in spawnedPoints)
            {
                if (obj != null)
                    Destroy(obj);
            }
            spawnedPoints.Clear();
            return;
        }

        if (spawnedPoints.Count == 0)
            return;

        currentSequence = DOTween.Sequence();

        for (int i = spawnedPoints.Count - 1; i >= 0; i--)
        {
            GameObject obj = spawnedPoints[i];
            if (obj == null)
                continue;

            float delay = (spawnedPoints.Count - 1 - i) * CascadeDelay;
            currentSequence.Join(
                obj.transform.DOScale(Vector3.zero, FadeOutDuration).SetDelay(delay).SetEase(Ease.InBack)
            );
        }

        currentSequence.OnComplete(() =>
        {
            foreach (var obj in spawnedPoints)
            {
                if (obj != null)
                    Destroy(obj);
            }
            spawnedPoints.Clear();
            currentSequence = null;
        });
    }
}

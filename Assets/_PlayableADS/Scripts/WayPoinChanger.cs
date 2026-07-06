using UnityEngine;

public class WayPoinChanger : MonoBehaviour
{
    public Transform tranform;
    public Transform targetTransform;

    public void ChangePos()
    {
        tranform.position = targetTransform.position;
    }
}
